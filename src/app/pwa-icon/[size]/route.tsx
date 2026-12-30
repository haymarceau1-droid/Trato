import { appIcon } from "@/lib/app-icon";

export async function GET(_req: Request, ctx: { params: Promise<{ size: string }> }) {
  // 0.56 deja el dibujo dentro de la zona segura cuando Android recorta el ícono en círculo.
  return appIcon(Number((await ctx.params).size) === 192 ? 192 : 512, { scale: 0.56 });
}
