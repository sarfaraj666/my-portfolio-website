import { readFileSync } from "node:fs";
import { join } from "node:path";
import PortfolioView from "../components/PortfolioView";

export default function HomePage() {
  const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
  const bodyMarkup = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
  const markup = bodyMarkup
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/src=(['"])portrait\.png\1/gi, 'src="/portfolio/portrait.png"');

  return <PortfolioView markup={markup} />;
}
