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
// Copy chips: write the dependency snippet to the clipboard and confirm inline.
document.querySelectorAll('.copy-chip').forEach(function (btn) {
  var label = btn.textContent;
  var artifact = (btn.dataset.copy.match(/<artifactId>([^<]+)</) || [])[1];
  if (artifact) btn.title = 'copy ' + artifact + ' Maven dependency';
  var reset = function () {
    setTimeout(function () {
      btn.textContent = label;
      btn.classList.remove('done', 'fail');
    }, 1800);
  };
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(btn.dataset.copy).then(function () {
      btn.textContent = artifact ? 'copied ' + artifact + ' ✓' : 'copied ✓';
      btn.classList.add('done');
      reset();
    }, function () {
      btn.textContent = 'copy blocked by browser, copy the snippet manually';
      btn.classList.add('fail');
      reset();
    });
  });
});

// Mobile navigation toggle.
var toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', function () {
    var nav = document.getElementById('mobile-nav');
    var open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.hidden = open;
  });
}
