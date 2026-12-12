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
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Hugo (user-chosen). Static output publishable via ASF infrastructure (.asf.yaml / buildbot or svnpubsub). No client-side framework.

## Users

Java developers evaluating or using a JSON-P / JSON-B implementation: library users adding Maven/Gradle dependencies, application-server integrators (TomEE, OpenWebBeans ecosystems), and contributors. Situation: they arrive to (a) confirm Johnzon implements the spec versions they need, (b) copy dependency coordinates, (c) look up configuration properties and module usage, (d) download/verify releases.

## Product Purpose

Apache Johnzon is an Apache Software Foundation Top Level Project providing an implementation of Jakarta JSON Processing (JSON-P 2.1, formerly JSR-353) and Jakarta JSON Binding (JSON-B 3.0), plus extensions: an object mapper, JAX-RS providers, and WebSocket (JSR-356) integration. The site's job: make Johnzon easy to evaluate, adopt, and reference.

## Positioning

Fully spec-compliant JSON-P 2.1 + JSON-B 3.0 implementation from the ASF, modular (use only the pieces you need), with tunable performance characteristics (buffer strategies, streaming) and deep Jakarta EE ecosystem integration. Sibling of TomEE/OpenWebBeans in the Apache Jakarta EE family.

## Operating Context

- Site rebuilt from scratch, replacing the Maven-site-plugin (fluido skin) generated site at https://svn.apache.org/repos/asf/johnzon/site/publish/
- Current content of record: one large index.html (user guide: modules, Maven coordinates, factory configuration properties, code examples), download.html, security.html, mailing-lists.html, changelog, apidocs/
- Modules: johnzon-core (JSON-P impl), johnzon-mapper, johnzon-jsonb, johnzon-jaxrs, johnzon-websocket; also johnzon-jsonp-strict (historical note: removed in 2.0.x, core is compliant by default)
- Current version lines: 2.x (jakarta namespace, latest release 2.2.0); 1.3.x maintenance line (javax namespace, latest 1.3.1); 1.2.x additionally published with a jakarta classifier via bytecode transformation
- ASF requirements apply: Apache branding, links to ASF (license, sponsorship, security, privacy), trademark attribution

## Capabilities and Constraints

- Static site only; no server-side runtime
- Decided: Maven-generated report pages (checkstyle, PMD, dependency reports, surefire, team, etc.) are dropped, not migrated
- Javadoc (apidocs/) and changelog remain as linked resources (external/legacy paths), not rebuilt
- Docs IA: separate pages — Home, Getting Started, module docs (Core, Mapper, JSON-B, JAX-RS, WebSocket), configuration reference, Download, Community, Security
- Content truth comes from the existing published site and Johnzon source repo; no invented benchmarks, testimonials, or claims

## Brand Commitments

- Name: Apache Johnzon. ASF project — Apache feather/branding requirements and required footer links are binding
- Keep the original Apache Johnzon logo on the homepage. Use the existing asset in `static/img/johnzon_logo.png`.
- Keep the guides and code on light backgrounds. Use navy for the homepage introduction and footer, with self-hosted DM Sans and Open Sans. Reserve monospace for code and coordinates. Keep the original blue and brown in the logo.

## Evidence on Hand

- Full current site source: https://svn.apache.org/repos/asf/johnzon/site/publish/ (svn export works)
- Real code examples and dependency coordinates in current index.html
- No testimonials, case studies, or benchmark data exist — do not fabricate

## Product Principles

- Copy-paste first: dependency coordinates and code examples are the site's most-used artifacts; they must be effortless to grab correctly
- Truth from the spec: lead with implemented spec versions and compliance status, the primary evaluation criterion
- Maintainable by committers: content is Markdown, structure is boring Hugo, no build exotica
- Modular like the product: each module gets its own clear page mirroring the artifact structure
- ASF-proper: all foundation requirements met without letting boilerplate dominate the design
