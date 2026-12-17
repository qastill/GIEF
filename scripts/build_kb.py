#!/usr/bin/env python3
"""Bangun data perpustakaan dan basis tanya-jawab dari PDF di repo.

Hasil:
  data/library.json  katalog dokumen publik (judul, ringkasan, halaman, ukuran, tautan)
  data/kb.json       potongan teks per halaman untuk pencarian dan jawaban AI

Jalankan dari akar repo:  python3 scripts/build_kb.py
Butuh poppler-utils (pdftotext, pdfinfo).
"""
import hashlib
import json
import os
import re
import subprocess
import sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
from catalog import CATEGORIES, DOCS  # noqa: E402

CHUNK = 900      # target panjang potongan (karakter)
MIN_PAGE = 60    # halaman dengan teks lebih pendek dilewati

EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.-]+")
PHONE = re.compile(r"(?:\+62|\(0\d{1,3}\)|\b0\d{2,3})[\s\-.]?\d{3,4}[\s\-.]?\d{3,5}\b")


def url_for(path):
    return "/" + "/".join(quote(p) for p in path.split("/"))


def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def pages_of(path):
    out = subprocess.run(["pdfinfo", path], capture_output=True, text=True).stdout
    m = re.search(r"^Pages:\s+(\d+)", out, re.M)
    return int(m.group(1)) if m else 0


def page_texts(path):
    out = subprocess.run(["pdftotext", "-enc", "UTF-8", path, "-"],
                         capture_output=True, text=True, errors="ignore").stdout
    return out.split("\f")


def clean(t):
    t = t.replace("\u00ad", "").replace("\ufb01", "fi").replace("\ufb02", "fl")
    t = re.sub(r"-\n(?=[a-z])", "", t)          # sambung kata terpotong
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r"\.{4,}", " … ", t)              # titik-titik daftar isi
    t = re.sub(r"\s*\n\s*", "\n", t)
    t = re.sub(r"\n(?=[a-z0-9(])", " ", t)       # gabung baris yang patah
    t = EMAIL.sub("[email disamarkan]", t)
    t = PHONE.sub("[nomor disamarkan]", t)
    return t.strip()


def chunks_of(text):
    """Potong teks satu halaman menjadi bagian ~CHUNK karakter di batas kalimat/baris."""
    parts = re.split(r"(?<=[.;:?!])\s+|\n", text)
    out, buf = [], ""
    for p in parts:
        p = p.strip()
        if not p:
            continue
        if len(buf) + len(p) + 1 > CHUNK and len(buf) > CHUNK * 0.4:
            out.append(buf)
            buf = p
        else:
            buf = (buf + " " + p).strip()
    if buf:
        if out and len(buf) < CHUNK * 0.3:
            out[-1] += " " + buf
        else:
            out.append(buf)
    return [re.sub(r"\s+", " ", c) for c in out]


def main():
    lib, kb_docs, kb_chunks = [], [], []
    seen_paths = set()
    for d in DOCS:
        path = os.path.join(ROOT, d["path"])
        if not os.path.exists(path):
            sys.exit(f"File tidak ditemukan: {d['path']}")
        h = md5(path)
        for a in d.get("aliases", []):
            ap = os.path.join(ROOT, a)
            if os.path.exists(ap) and md5(ap) != h:
                print(f"PERINGATAN: alias berbeda isi: {a}", file=sys.stderr)
        seen_paths.add(d["path"])
        seen_paths.update(d.get("aliases", []))
        if d.get("public") is False:
            continue
        entry = {
            "id": d["id"], "cat": d["cat"], "type": d["type"], "year": d["year"],
            "short": d["short"], "title": d["title"], "issuer": d["issuer"],
            "lang": d.get("lang", "ID"), "modules": d["modules"], "key": d.get("key", False),
            "summary": d["summary"], "url": url_for(d["path"]),
            "file": os.path.basename(d["path"]),
            "pages": pages_of(path), "bytes": os.path.getsize(path),
        }
        lib.append(entry)
        di = len(kb_docs)
        kb_docs.append(d["id"])
        n = 0
        for pi, raw in enumerate(page_texts(path), start=1):
            t = clean(raw)
            if len(t) < MIN_PAGE:
                continue
            for c in chunks_of(t):
                if len(c) >= MIN_PAGE:
                    kb_chunks.append([di, pi, c])
                    n += 1
        entry["chunks"] = n
        print(f"{d['id']:32s} {entry['pages']:4d} hlm {n:5d} potongan", file=sys.stderr)

    # file PDF di repo yang belum masuk katalog
    for dp, _, fs in os.walk(ROOT):
        if "/.git" in dp:
            continue
        for f in fs:
            if f.lower().endswith(".pdf"):
                rel = os.path.relpath(os.path.join(dp, f), ROOT)
                if rel not in seen_paths:
                    print(f"PERINGATAN: belum ada di katalog: {rel}", file=sys.stderr)

    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    with open(os.path.join(ROOT, "data/library.json"), "w", encoding="utf-8") as f:
        json.dump({"categories": CATEGORIES, "docs": lib}, f, ensure_ascii=False, indent=1)
    with open(os.path.join(ROOT, "data/kb.json"), "w", encoding="utf-8") as f:
        json.dump({"docs": kb_docs, "chunks": kb_chunks}, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{len(lib)} dokumen, {len(kb_chunks)} potongan", file=sys.stderr)


if __name__ == "__main__":
    main()
