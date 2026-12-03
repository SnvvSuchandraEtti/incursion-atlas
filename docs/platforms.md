# Platform selection

The difficult part of this project is keeping an editorial catalogue, interactive graph, viewing history and daily schedule consistent on mobile. The site also needs to survive traffic from a shared social link without requiring an account or a new subscription.

| Candidate | Fit for this project | Development and operations tradeoff |
|---|---|---|
| Lovable | Can create a visual starting point, connect GitHub and sync a project for editing outside the builder. | A generated homepage still needs custom graph behavior, planner tests and fact-checking. Generating the app would consume credits for an additional implementation. [GitHub integration](https://docs.lovable.dev/integrations/github) · [ChatGPT integration](https://docs.lovable.dev/tips-tricks/chatgpt-app) |
| Replit | Provides an editable development environment, app testing, hosted deployment options, authentication and databases. | A separate hosted runtime would duplicate work when the requested production destination is Vercel. It remains a viable place to edit the portable files. [Publishing options](https://docs.replit.com/features/publishing/deployment-types) |
| Base44 | Managed entities and auth suit future account-based features. Its API documents GitHub synchronization in both directions. | For an anonymous watch guide, adopting hosted entities increases the number of systems to maintain. Verified workspace permissions and plan entitlements would be needed before relying on its GitHub bridge. [GitHub API](https://docs.base44.com/developers/references/apps-api/sections/github.md) |
| Custom React application | Suitable for reusable dossier views, animation, responsive layout and third-party graph components. React Flow includes default keyboard support. | Adds a runtime and package lifecycle to this compact data set. It becomes more attractive if the graph grows into an editor or the product needs many independently updated live views. [React Flow accessibility](https://reactflow.dev/learn/advanced-use/accessibility) |
| Custom static HTML, CSS and JavaScript modules | Chosen. Direct control over the original art, typography, responsive layout, graph interaction and accessible list. Browser-local viewing state has no per-visitor database cost. | The team must implement focus, gesture handling, stable URLs, caching and tests. An account-wide or community-wide feature needs a separately provisioned backend. The source can be served by Vercel or another static host. |

## Graph rendering

React Flow offers accessible built-in graph controls and node focus. Cytoscape.js offers a wide selection of graph layouts for larger or less structured networks. A curated, finite collection can instead use lightweight SVG geometry and native controls with explicit edge explanations. This gives the artwork a predictable layout and keeps the text guide usable separately. Reconsider a graph library if profiling shows layout or hit-testing failures as the catalogue expands. [Cytoscape.js](https://js.cytoscape.org/) · [React Flow](https://reactflow.dev/learn/advanced-use/accessibility)

No paid competing prototypes were commissioned. These are design judgments and documented product capabilities. The table does not imply an authenticated rollout on every platform.

## Hosting budget

For eligible personal, noncommercial use, Vercel publishes a free Hobby tier. Its general limits page lists 100 GB of included fast data transfer and the Hobby page lists one million edge requests. Treat both as caps shared by the account. For illustration, 10,000 cold visits at 1 MB of transferred assets each consume about 10 GB before repeat requests and crawler traffic. Real consumption depends on compressed bytes requested per visit. Existing usage, plan eligibility and provider rules determine available headroom. A free allowance does not guarantee uptime during an unusually large launch. No paid upgrade has been authorized. [General limits](https://vercel.com/docs/limits) · [Hobby terms and usage](https://vercel.com/docs/plans/hobby)
