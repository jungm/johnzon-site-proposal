<!--
  Licensed to the Apache Software Foundation (ASF) under one
  or more contributor license agreements.  See the NOTICE file
  distributed with this work for additional information
  regarding copyright ownership.  The ASF licenses this file
  to you under the Apache License, Version 2.0 (the
  "License"); you may not use this file except in compliance
  with the License.  You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

  Unless required by applicable law or agreed to in writing,
  software distributed under the License is distributed on an
  "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
  KIND, either express or implied.  See the License for the
  specific language governing permissions and limitations
  under the License.
-->
# Apache Johnzon website proposal

Both previews build the `johnzon-site` module in the Johnzon repository.

| Preview | Source |
| --- | --- |
| [Proposed Johnzon website (AsciidoctorJ and FreeMarker)](https://jungm.github.io/johnzon-site-proposal/java/) | [feature/johnzon-website](https://github.com/jungm/johnzon/tree/feature/johnzon-website/johnzon-site) |
| [Earlier JBake prototype](https://jungm.github.io/johnzon-site-proposal/) | [feature/jbake-site](https://github.com/jungm/johnzon/tree/feature/jbake-site/johnzon-site) |

After pushing either branch, run **Preview Johnzon site on GitHub Pages**
from this repository's Actions tab. A push to `main` here also refreshes
both previews. Each run selects the latest stable 2.x and 1.x versions from
[Apache downloads](https://downloads.apache.org/johnzon/), builds the Javadoc
from the corresponding 2.x tag and records both versions and commits in its
job summary. The previews share the same selection for the entire build.

The original Hugo prototype remains here for comparison. The following
instructions apply to that prototype.

## Editing content

Edit page content in `content/` and the homepage in `layouts/home.html`.

| Path | Page |
|------|------|
| `content/docs/*.md` | Module documentation (weight orders the sidebar) |
| `content/download.md` | Releases, signatures, API coordinates |
| `content/community.md` | Mailing lists, issues, source |
| `content/security.md` | Vulnerability reporting |

Set `params.version` and `params.legacyVersion` in `hugo.toml` for current and
maintenance releases. The download tables, code examples and copy buttons read
these values at build time.

The homepage and getting started guide share the API selector and snippets in
`layouts/_partials/selector.html` and `layouts/_partials/examples.html`.
The module list uses the descriptions and weights in the documentation front matter.
See [DESIGN.md](DESIGN.md) for layout and writing conventions.

The homepage JSON-B example lives in `layouts/_partials/binding.html`.
Hugo renders all four combinations of naming and null handling at build time.
When changing the model, update the sample JSON and check each combination
against the release by running the corresponding full Java example.

Search uses a static index of headings and text from the guides and project pages.
Hugo generates the index in `layouts/_partials/search.html`. The browser fetches
it when the reader opens search. Press `/` to open it and Escape to close it.

## Building

```console
hugo server    # live preview at http://localhost:1313/
hugo build     # static output in public/
```

The prototype used Hugo 0.154.5. The standard edition is sufficient.

## Javadoc

`./build-apidocs.sh` checks out the release tag matching `params.version` from
`hugo.toml`, runs `mvn javadoc:aggregate` on it and copies the result to
`static/apidocs/` (gitignored). Hugo then publishes it as `/apidocs/`.

## Building a standalone Hugo archive

The generated `public/` directory is what gets published. Run `./build-apidocs.sh` before
publishing so `/apidocs/` is part of the output.

## Licensing

The site itself is licensed under the Apache License, Version 2.0 (see `LICENSE`).
The site serves [Open Sans](static/fonts/OFL.txt) and [DM Sans](static/fonts/OFL-DM-Sans.txt)
locally. Each font’s SIL Open Font License is distributed alongside its files.
