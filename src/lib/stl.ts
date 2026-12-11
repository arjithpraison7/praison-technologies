import type { Manifold } from "manifold-3d";

/** Binary STL from a manifold (mm units). */
export function toStl(part: Manifold): Blob {
  const mesh = part.getMesh();
  const { vertProperties: v, triVerts: t, numProp: n } = mesh;
  const tris = t.length / 3;
  const buf = new ArrayBuffer(84 + tris * 50);
  const dv = new DataView(buf);
  const header = "Praison Technologies enclosure generator";
  for (let i = 0; i < header.length; i++) dv.setUint8(i, header.charCodeAt(i));
  dv.setUint32(80, tris, true);
  let o = 84;
  for (let i = 0; i < tris; i++) {
    const a = t[i * 3] * n, b = t[i * 3 + 1] * n, c = t[i * 3 + 2] * n;
    const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2];
    const wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    for (const f of [nx, ny, nz]) { dv.setFloat32(o, f, true); o += 4; }
    for (const idx of [a, b, c]) {
      dv.setFloat32(o, v[idx], true);
      dv.setFloat32(o + 4, v[idx + 1], true);
      dv.setFloat32(o + 8, v[idx + 2], true);
      o += 12;
    }
    dv.setUint16(o, 0, true);
    o += 2;
  }
  return new Blob([buf], { type: "model/stl" });
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
