import { join } from "node:path";

const directory = Bun.argv[2];
if (!directory) throw new Error("Pass the verified tutorial build directory.");

const notices = {
  en: "Tutorial preview. You can read every step now. The starter files will be available with the lab release.",
  es: "Vista previa del tutorial. Ya puedes leer todos los pasos. Los archivos iniciales estarán disponibles con la publicación del laboratorio.",
  "pt-br": "Prévia do tutorial. Você já pode ler todas as etapas. Os arquivos iniciais ficarão disponíveis com a publicação do laboratório.",
};

for (const [language, notice] of Object.entries(notices)) {
  const path = join(directory, language, "index.html");
  const original = await Bun.file(path).text();
  let disabled = 0;
  const html = await new HTMLRewriter()
    .on("main > h1", {
      element(heading) {
        heading.after(`<p class="checkpoint">${notice}</p>`, { html: true });
      },
    })
    .on('a[href*="/releases/download/"]', {
      element(link) {
        link.removeAttribute("href");
        disabled++;
      },
    })
    .transform(new Response(original, { headers: { "Content-Type": "text/html; charset=utf-8" } }))
    .text();
  if (disabled !== 2 || !html.includes(notice)) {
    throw new Error(`Could not mark the starter downloads in ${language}.`);
  }
  await Bun.write(path, html);
}
