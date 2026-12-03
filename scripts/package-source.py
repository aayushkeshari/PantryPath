from pathlib import Path
import zipfile
root=Path(__file__).resolve().parents[1];dest=root/'dist/docs/PantryPath-source.zip'
with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(root.rglob('*')):
  rel=p.relative_to(root)
  if p.is_file() and p!=dest and not any(x in {'.git','node_modules','__pycache__'} for x in rel.parts) and p.suffix!='.gz':z.write(p,Path('PantryPath')/rel)
with zipfile.ZipFile(dest) as z:
 assert z.testzip() is None
 print(f'Source package: {len(z.namelist())} files, {dest.stat().st_size:,} bytes')
