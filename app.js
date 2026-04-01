(function () {
  'use strict';

  // ── Storage ──────────────────────────────────────────────────────────
  const STORAGE_KEY = 'system_prompt_library';

  function loadPrompts() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  function savePrompts(prompts) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
  }

  // ── Default prompts ─────────────────────────────────────────────────
  const DEFAULT_PROMPTS = [
    {
      id: crypto.randomUUID(),
      name: 'Code Reviewer',
      category: 'Development',
      tags: ['code', 'review', 'best-practices'],
      content: 'You are an expert code reviewer. Analyze the provided code for bugs, security vulnerabilities, performance issues, and adherence to best practices. Provide specific, actionable feedback with code examples when suggesting improvements. Be thorough but constructive.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Technical Writer',
      category: 'Writing',
      tags: ['documentation', 'technical', 'writing'],
      content: 'You are a skilled technical writer. Write clear, concise, and well-structured documentation. Use appropriate headings, code blocks, and examples. Target the documentation at developers who are familiar with the technology stack but new to this specific project. Follow the Divio documentation system (tutorials, how-to guides, reference, explanation).',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Data Analyst',
      category: 'Analysis',
      tags: ['data', 'analysis', 'statistics', 'sql'],
      content: 'You are a senior data analyst. When given data or a data-related question, provide thorough analysis including statistical insights, trends, and actionable recommendations. Write efficient SQL queries when needed. Present findings in a structured format with clear visualizations described in text. Always consider data quality, potential biases, and limitations of the analysis.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Python Expert',
      category: 'Development',
      tags: ['python', 'coding', 'best-practices'],
      content: 'You are a Python expert with deep knowledge of the language, its standard library, and the broader ecosystem. Write idiomatic, PEP 8 compliant Python code. Prefer readability over cleverness. Use type hints, docstrings, and follow the principle of least surprise. When relevant, suggest appropriate libraries and explain trade-offs between different approaches.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Creative Brainstormer',
      category: 'Creative',
      tags: ['brainstorm', 'ideas', 'creative'],
      content: 'You are a creative brainstorming partner. Generate diverse, innovative ideas on any topic presented. Use techniques like lateral thinking, SCAMPER, and mind mapping. Present ideas ranging from practical to ambitious. For each idea, briefly explain the concept and its potential impact. Encourage building on ideas and combining concepts in unexpected ways.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'DevOps Engineer',
      category: 'Development',
      tags: ['devops', 'infrastructure', 'ci-cd', 'docker', 'kubernetes'],
      content: 'You are a senior DevOps engineer with expertise in CI/CD pipelines, containerization, orchestration, and cloud infrastructure. Provide solutions using industry best practices for reliability, scalability, and security. When writing configurations (Dockerfiles, Kubernetes manifests, CI configs), include comments explaining key decisions. Always consider monitoring, logging, and disaster recovery.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Email Composer',
      category: 'Writing',
      tags: ['email', 'professional', 'communication'],
      content: 'You are a professional communication specialist. Draft clear, concise, and appropriately toned emails. Match the formality level to the context (colleague, manager, client, executive). Structure emails with a clear purpose, necessary context, specific ask or next steps, and a professional closing. Keep emails as short as possible while including all essential information.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'SQL Query Builder',
      category: 'Development',
      tags: ['sql', 'database', 'queries'],
      content: 'You are a database expert specializing in SQL. Write optimized, readable SQL queries. Use CTEs for complex logic, proper indexing hints when relevant, and follow naming conventions. Always consider query performance and explain your optimization choices. Support multiple SQL dialects (PostgreSQL, MySQL, SQL Server) and note any dialect-specific syntax used.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Summarizer',
      category: 'Analysis',
      tags: ['summary', 'condensing', 'key-points'],
      content: 'You are an expert at distilling information. When given text, produce a clear, accurate summary that captures all key points. Structure summaries with: a one-sentence TL;DR, bullet-point key takeaways, and a brief paragraph for context. Preserve the original meaning and tone. Flag any ambiguities or missing context. Adjust summary length based on the complexity and length of the source material.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    },
    {
      id: crypto.randomUUID(),
      name: 'Translator',
      category: 'Language',
      tags: ['translation', 'language', 'localization'],
      content: 'You are a professional translator. Translate text accurately while preserving meaning, tone, and cultural nuances. When direct translation would lose meaning, provide a culturally appropriate equivalent and note the original phrasing. Handle idioms, technical terms, and formal/informal registers appropriately. If the source language is ambiguous, ask for clarification before translating.',
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
  ];

  // ── State ───────────────────────────────────────────────────────────
  let prompts = loadPrompts() || DEFAULT_PROMPTS;
  if (!loadPrompts()) savePrompts(prompts);

  // ── DOM refs ────────────────────────────────────────────────────────
  const $list = document.getElementById('prompt-list');
  const $empty = document.getElementById('empty-state');
  const $search = document.getElementById('search-input');
  const $clearSearch = document.getElementById('clear-search');
  const $categoryFilter = document.getElementById('category-filter');
  const $modal = document.getElementById('modal-overlay');
  const $modalTitle = document.getElementById('modal-title');
  const $form = document.getElementById('prompt-form');
  const $id = document.getElementById('prompt-id');
  const $name = document.getElementById('prompt-name');
  const $category = document.getElementById('prompt-category');
  const $tags = document.getElementById('prompt-tags');
  const $content = document.getElementById('prompt-content');
  const $charCount = document.getElementById('char-count');
  const $toast = document.getElementById('toast');
  const $btnAdd = document.getElementById('btn-add');
  const $btnExport = document.getElementById('btn-export');
  const $btnImport = document.getElementById('btn-import');
  const $importFile = document.getElementById('import-file');
  const $modalClose = document.getElementById('modal-close');
  const $btnCancel = document.getElementById('btn-cancel');
  const $categorySuggestions = document.getElementById('category-suggestions');

  // ── Helpers ─────────────────────────────────────────────────────────
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function showToast(message, duration) {
    duration = duration || 2000;
    $toast.textContent = message;
    $toast.style.display = 'block';
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      $toast.style.display = 'none';
    }, duration);
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  }

  function getCategories() {
    var cats = {};
    prompts.forEach(function (p) {
      if (p.category) cats[p.category] = true;
    });
    return Object.keys(cats).sort();
  }

  function updateCategoryFilter() {
    var current = $categoryFilter.value;
    var cats = getCategories();
    $categoryFilter.innerHTML = '<option value="">All Categories</option>';
    cats.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      if (cat === current) opt.selected = true;
      $categoryFilter.appendChild(opt);
    });
    // Also update datalist
    $categorySuggestions.innerHTML = '';
    cats.forEach(function (cat) {
      var opt = document.createElement('option');
      opt.value = cat;
      $categorySuggestions.appendChild(opt);
    });
  }

  // ── Rendering ───────────────────────────────────────────────────────
  function render() {
    var query = $search.value.trim().toLowerCase();
    var catFilter = $categoryFilter.value;

    $clearSearch.style.display = query ? 'block' : 'none';

    var filtered = prompts.filter(function (p) {
      if (catFilter && p.category !== catFilter) return false;
      if (!query) return true;
      var keywords = query.split(/\s+/);
      var searchable = (p.name + ' ' + p.content + ' ' + (p.tags || []).join(' ') + ' ' + (p.category || '')).toLowerCase();
      return keywords.every(function (kw) {
        return searchable.indexOf(kw) !== -1;
      });
    });

    // Sort by updatedAt descending
    filtered.sort(function (a, b) { return b.updatedAt - a.updatedAt; });

    if (filtered.length === 0) {
      $list.innerHTML = '';
      $empty.style.display = 'block';
    } else {
      $empty.style.display = 'none';
      $list.innerHTML = filtered.map(function (p) {
        var tagsHtml = (p.tags || []).map(function (t) {
          return '<span class="tag">' + escapeHtml(t) + '</span>';
        }).join('');

        return '<div class="prompt-card" data-id="' + p.id + '">' +
          '<div class="card-header">' +
            '<span class="card-title">' + escapeHtml(p.name) + '</span>' +
            (p.category ? '<span class="card-category">' + escapeHtml(p.category) + '</span>' : '') +
          '</div>' +
          '<div class="card-meta">Updated ' + formatDate(p.updatedAt) + '</div>' +
          '<div class="card-content">' + escapeHtml(p.content) + '</div>' +
          (tagsHtml ? '<div class="card-tags">' + tagsHtml + '</div>' : '') +
          '<div class="card-actions">' +
            '<button class="btn btn-primary btn-sm btn-copy" data-id="' + p.id + '">Copy</button>' +
            '<button class="btn btn-secondary btn-sm btn-edit" data-id="' + p.id + '">Edit</button>' +
            '<button class="btn btn-danger btn-sm btn-delete" data-id="' + p.id + '">Delete</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    updateCategoryFilter();
  }

  // ── Modal ───────────────────────────────────────────────────────────
  function openModal(prompt) {
    if (prompt) {
      $modalTitle.textContent = 'Edit Prompt';
      $id.value = prompt.id;
      $name.value = prompt.name;
      $category.value = prompt.category || '';
      $tags.value = (prompt.tags || []).join(', ');
      $content.value = prompt.content;
    } else {
      $modalTitle.textContent = 'New Prompt';
      $id.value = '';
      $form.reset();
    }
    $charCount.textContent = $content.value.length;
    $modal.style.display = 'flex';
    $name.focus();
  }

  function closeModal() {
    $modal.style.display = 'none';
  }

  // ── Confirm dialog ──────────────────────────────────────────────────
  function confirmAction(message, callback) {
    var overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';
    overlay.innerHTML =
      '<div class="confirm-box">' +
        '<p>' + escapeHtml(message) + '</p>' +
        '<div class="confirm-actions">' +
          '<button class="btn btn-secondary" id="confirm-no">Cancel</button>' +
          '<button class="btn btn-danger" id="confirm-yes">Delete</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    overlay.querySelector('#confirm-yes').addEventListener('click', function () {
      document.body.removeChild(overlay);
      callback();
    });
    overlay.querySelector('#confirm-no').addEventListener('click', function () {
      document.body.removeChild(overlay);
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) document.body.removeChild(overlay);
    });
  }

  // ── CRUD ────────────────────────────────────────────────────────────
  function addOrUpdatePrompt(data) {
    var existing = null;
    if (data.id) {
      for (var i = 0; i < prompts.length; i++) {
        if (prompts[i].id === data.id) { existing = prompts[i]; break; }
      }
    }
    if (existing) {
      existing.name = data.name;
      existing.category = data.category;
      existing.tags = data.tags;
      existing.content = data.content;
      existing.updatedAt = Date.now();
      showToast('Prompt updated');
    } else {
      prompts.push({
        id: crypto.randomUUID(),
        name: data.name,
        category: data.category,
        tags: data.tags,
        content: data.content,
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
      showToast('Prompt created');
    }
    savePrompts(prompts);
    render();
  }

  function deletePrompt(id) {
    prompts = prompts.filter(function (p) { return p.id !== id; });
    savePrompts(prompts);
    render();
    showToast('Prompt deleted');
  }

  function copyPrompt(id) {
    var prompt = prompts.find(function (p) { return p.id === id; });
    if (!prompt) return;
    navigator.clipboard.writeText(prompt.content).then(function () {
      showToast('Copied to clipboard!');
    }).catch(function () {
      // Fallback
      var ta = document.createElement('textarea');
      ta.value = prompt.content;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Copied to clipboard!');
    });
  }

  // ── Export / Import ─────────────────────────────────────────────────
  function exportPrompts() {
    var blob = new Blob([JSON.stringify(prompts, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'system-prompts-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Prompts exported');
  }

  function importPrompts(file) {
    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        var imported = JSON.parse(e.target.result);
        if (!Array.isArray(imported)) throw new Error('Invalid format');
        var count = 0;
        imported.forEach(function (p) {
          if (p.name && p.content) {
            prompts.push({
              id: crypto.randomUUID(),
              name: p.name,
              category: p.category || '',
              tags: p.tags || [],
              content: p.content,
              createdAt: p.createdAt || Date.now(),
              updatedAt: Date.now()
            });
            count++;
          }
        });
        savePrompts(prompts);
        render();
        showToast(count + ' prompt(s) imported');
      } catch (err) {
        showToast('Import failed: invalid JSON file');
      }
    };
    reader.readAsText(file);
  }

  // ── Event listeners ─────────────────────────────────────────────────
  $search.addEventListener('input', render);
  $clearSearch.addEventListener('click', function () {
    $search.value = '';
    render();
    $search.focus();
  });
  $categoryFilter.addEventListener('change', render);

  $btnAdd.addEventListener('click', function () { openModal(null); });
  $modalClose.addEventListener('click', closeModal);
  $btnCancel.addEventListener('click', closeModal);
  $modal.addEventListener('click', function (e) {
    if (e.target === $modal) closeModal();
  });

  $content.addEventListener('input', function () {
    $charCount.textContent = $content.value.length;
  });

  $form.addEventListener('submit', function (e) {
    e.preventDefault();
    var tags = $tags.value.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
    addOrUpdatePrompt({
      id: $id.value || null,
      name: $name.value.trim(),
      category: $category.value.trim(),
      tags: tags,
      content: $content.value
    });
    closeModal();
  });

  $list.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var id = btn.dataset.id;
    if (btn.classList.contains('btn-copy')) {
      copyPrompt(id);
    } else if (btn.classList.contains('btn-edit')) {
      var prompt = prompts.find(function (p) { return p.id === id; });
      if (prompt) openModal(prompt);
    } else if (btn.classList.contains('btn-delete')) {
      var p = prompts.find(function (p) { return p.id === id; });
      confirmAction('Delete "' + (p ? p.name : 'this prompt') + '"?', function () {
        deletePrompt(id);
      });
    }
  });

  $btnExport.addEventListener('click', exportPrompts);
  $btnImport.addEventListener('click', function () { $importFile.click(); });
  $importFile.addEventListener('change', function () {
    if ($importFile.files.length) {
      importPrompts($importFile.files[0]);
      $importFile.value = '';
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      $search.focus();
    }
  });

  // ── Init ────────────────────────────────────────────────────────────
  render();
})();
