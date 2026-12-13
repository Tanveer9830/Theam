const pageLabels = {
  overview: 'Overview',
  servers: 'Servers',
  console: 'Console',
  addons: 'Add-ons',
  activity: 'Activity',
  admin: 'Overview',
  users: 'Users',
  nodes: 'Nodes',
};

const dialog = document.querySelector('#preview-dialog');
const toast = document.querySelector('#toast');
const sidebar = document.querySelector('#sidebar');
let toastTimer;
let activeRole = 'client';

function announce(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
}

function openDialog({ title, copy, detail = '', kicker = 'PREVIEW ACTION' }) {
  document.querySelector('#dialog-kicker').textContent = kicker;
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-copy').textContent = copy;
  const detailElement = document.querySelector('#dialog-detail');
  detailElement.textContent = detail;
  detailElement.hidden = !detail;
  dialog.showModal();
}

function showPage(page) {
  const isAdmin = activeRole === 'admin';
  const available = isAdmin ? ['admin', 'users', 'nodes'] : ['overview', 'servers', 'console', 'addons', 'activity'];
  const destination = available.includes(page) ? page : (isAdmin ? 'admin' : 'overview');

  document.querySelectorAll('[data-section]').forEach((section) => {
    const visible = section.dataset.section === destination;
    section.hidden = !visible;
    section.classList.toggle('is-visible', visible);
  });

  document.querySelectorAll('[data-page]').forEach((button) => {
    const selected = button.dataset.page === destination;
    button.classList.toggle('is-active', selected);
    if (selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  document.querySelector('#breadcrumb').textContent = pageLabels[destination];
  sidebar.classList.remove('is-open');
  document.querySelector('.mobile-menu').setAttribute('aria-expanded', 'false');
}

function setRole(role) {
  activeRole = role;
  const isAdmin = role === 'admin';
  document.querySelector('.client-nav').hidden = isAdmin;
  document.querySelector('.admin-nav').hidden = !isAdmin;
  document.querySelector('#account-role').textContent = isAdmin ? 'Administrator preview' : 'Personal account';
  document.querySelector('#avatar').textContent = isAdmin ? 'A' : 'T';
  document.querySelectorAll('[data-role]').forEach((button) => {
    const selected = button.dataset.role === role;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  showPage(isAdmin ? 'admin' : 'overview');
}

function handleAction(action, source) {
  const actions = {
    'create-server': ['Create a server', 'This control is a visual example. No server will be created from the preview.'],
    'create-user': ['Add a user', 'This control is a visual example. No account or invitation will be created.'],
    'create-node': ['Add a node', 'This control is a visual example. No node configuration will be saved.'],
    profile: ['Account menu', 'Profile and sign-out actions are not connected in the preview.'],
    'resource-help': ['Sample resource values', 'The memory, storage, and CPU values are invented for the preview. Live values require a connected Panel.'],
    'addon-install': [`${source?.dataset.plugin ?? 'Plugin'} installer`, 'This website is a static preview. In the real Pterodactyl extension, the selected JAR is checked against Modrinth’s SHA-512 and uploaded only after you confirm the target server folder.'],
    'addon-import': ['FiveM resource import', 'The preview does not upload files. In the real extension, a trusted ZIP is inspected and imported through the Panel’s file permissions. server.cfg remains yours to review.'],
  };

  if (action === 'dismiss-banner') {
    document.querySelector('#preview-banner').hidden = true;
    return;
  }

  if (action === 'menu') {
    const open = sidebar.classList.toggle('is-open');
    source.setAttribute('aria-expanded', String(open));
    return;
  }

  if (action === 'copy-console') {
    const text = document.querySelector('#console-output').innerText;
    if (!navigator.clipboard?.writeText) {
      announce('Clipboard access is unavailable in this browser.');
      return;
    }
    navigator.clipboard.writeText(text)
      .then(() => announce('Sample console text copied.'))
      .catch(() => announce('Clipboard access is unavailable in this browser.'));
    return;
  }

  if (action === 'clear-console') {
    document.querySelector('#console-output').textContent = '';
    announce('Sample output cleared.');
    return;
  }

  const [title, copy] = actions[action] ?? ['Preview only', 'This control is not connected to a live Panel.'];
  const serverName = source?.dataset.server;
  if (serverName) {
    const detail = `${source.dataset.game} · ${source.dataset.status} · Sample server`;
    openDialog({ title: serverName, copy: 'Server details are shown as a visual example. Power and resource controls are not connected.', detail, kicker: 'SERVER PREVIEW' });
  } else {
    openDialog({ title, copy });
  }
}

document.addEventListener('click', (event) => {
  const addonTab = event.target.closest('[data-addon-tab]');
  if (addonTab) {
    const selected = addonTab.dataset.addonTab;
    document.querySelectorAll('[data-addon-tab]').forEach((button) => {
      const active = button.dataset.addonTab === selected;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-addon-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.addonPanel !== selected;
    });
    return;
  }

  const roleButton = event.target.closest('[data-role]');
  if (roleButton) {
    setRole(roleButton.dataset.role);
    return;
  }

  const pageButton = event.target.closest('[data-page], [data-page-link]');
  if (pageButton) {
    showPage(pageButton.dataset.page ?? pageButton.dataset.pageLink);
    return;
  }

  const actionButton = event.target.closest('[data-action]');
  if (actionButton) {
    handleAction(actionButton.dataset.action, actionButton);
    return;
  }

  const serverButton = event.target.closest('[data-server]');
  if (serverButton) {
    handleAction('server-details', serverButton);
  }
});

document.addEventListener('input', (event) => {
  const input = event.target.closest('[data-search]');
  if (!input) return;
  const table = input.closest('.table-surface');
  const query = input.value.trim().toLowerCase();
  const rows = [...table.querySelectorAll('[data-row]')];
  let visibleRows = 0;
  rows.forEach((row) => {
    const visible = row.dataset.searchRow.includes(query);
    row.hidden = !visible;
    if (visible) visibleRows += 1;
  });
  table.querySelector('.empty-search').hidden = visibleRows > 0;
});

document.querySelector('#command-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#command-input');
  if (input.value.trim()) announce('Preview only. No command was sent to a server.');
  input.value = '';
});

document.addEventListener('click', (event) => {
  if (sidebar.classList.contains('is-open') && !event.target.closest('#sidebar') && !event.target.closest('.mobile-menu')) {
    sidebar.classList.remove('is-open');
    document.querySelector('.mobile-menu').setAttribute('aria-expanded', 'false');
  }
});

showPage('overview');
