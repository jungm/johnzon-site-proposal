/*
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
*/
document.querySelectorAll('.copy-btn').forEach(button => {
  const label = button.querySelector('span');
  const original = label.textContent;
  let timeout;
  button.addEventListener('click', async () => {
    const source = button.closest('.artifact-line, .codebox, .examples');
    const code = (source.querySelector('[data-api]:not([hidden])') || source).querySelector('code');
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(button.dataset.copy || code.textContent.trimEnd());
      label.textContent = 'Copied';
      button.classList.add('done');
    } catch {
      // Keep the full Maven snippet available even when clipboard access is blocked.
      if (button.dataset.copy) code.textContent = button.dataset.copy;
      window.getSelection().selectAllChildren(code);
      label.textContent = 'Selected';
    }
    timeout = setTimeout(() => {
      label.textContent = original;
      button.classList.remove('done');
    }, 2000);
  });
});

document.querySelectorAll('.setup').forEach(setup => {
  const formats = setup.querySelectorAll('[data-format]');
  function update(format) {
    const api = setup.querySelector('input:checked').value;
    formats.forEach(button => button.setAttribute('aria-pressed', button.dataset.format === format));
    setup.querySelectorAll('[data-api]').forEach(panel => {
      panel.hidden = panel.dataset.api !== api || panel.dataset.language !== format;
    });
  }
  formats.forEach(button => button.addEventListener('click', () => update(button.dataset.format)));
  function refresh() {
    update(setup.querySelector('[aria-pressed=true]').dataset.format);
  }
  setup.addEventListener('change', refresh);
  refresh();
});

document.querySelectorAll('.nav-toggle, .docs-toggle').forEach(toggle => {
  const open = () => toggle.getAttribute('aria-expanded') === 'true';
  const nav = toggle.closest('nav');
  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', !open()));
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open()) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (open() && !nav.contains(event.target)) toggle.setAttribute('aria-expanded', 'false');
  });
});
