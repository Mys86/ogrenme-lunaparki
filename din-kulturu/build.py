from pathlib import Path
root=Path(__file__).resolve().parent
html=(root/'index.template.html').read_text()
for tag,name in [('STYLE','style.css'),('CONTENT','content.js'),('ENGINE','engine.js'),('APP','app.js')]:
    value=(root/name).read_text()
    if name.endswith('.js'): value=value.replace('</script','<\\/script')
    html=html.replace('/*'+tag+'*/',value)
out=root.parent/'din-kulturu.html'
out.write_text(html)
print(f'{out}: {out.stat().st_size} bytes')
