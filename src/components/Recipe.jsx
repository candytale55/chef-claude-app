import remarkGfm from "remark-gfm";
import ReactMarkdown from 'react-markdown';
import { normalizeMarkdownTables } from '../utils/markdown';

/** Renders provider output as Markdown with GitHub-style table support. */
export default function Recipe({recipe}) {

  return (
    <section className='suggested-recipe-container' aria-live='polite'>
      <h2>Chef Claude Recommends:</h2>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {normalizeMarkdownTables(recipe)}
      </ReactMarkdown>
    </section>
  );
}