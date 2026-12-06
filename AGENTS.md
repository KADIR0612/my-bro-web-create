<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Store area-specific copy and FAQs in `AreaPage` data rendered by the shared `AreaDetail`, keeping location content reusable and consistent.
- Keep JSON-LD serialization in shared helpers and attach page-specific schema through TanStack route `head()` so markup is consistent and server-rendered.
- Keep retired public area paths as explicit permanent Vercel redirects to `/services` so old links remain useful after route removal.
