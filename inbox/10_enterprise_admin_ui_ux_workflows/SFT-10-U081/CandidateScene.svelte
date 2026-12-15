<script lang="ts">
  import { page } from '$app/state';
  import { Dialog, Switch, Tabs } from 'bits-ui';
  import { Debounced, PressedKeys } from 'runed';
  import { mode, toggleMode } from 'mode-watcher';
  import { toast } from 'svelte-sonner';
  import { ShieldCheck, MagnifyingGlass, Moon, Sun, CheckCircle, SlidersHorizontal } from 'phosphor-svelte';
  import Icon from '@iconify/svelte';

  interface LedgerRow {
    id: string;
    name: string;
    scope: string;
    status: 'active' | 'pending' | 'escalated';
    latencyMs: number;
  }

  let rows = $state<LedgerRow[]>([
    { id: 'ROW-101', name: 'Kurogane Photonics Primary Cluster', scope: 'prod-us-east', status: 'active', latencyMs: 18 },
    { id: 'ROW-102', name: 'Kurogane Photonics Audit Pipeline', scope: 'compliance-eu', status: 'pending', latencyMs: 42 },
    { id: 'ROW-103', name: 'Kurogane Photonics Failover Node', scope: 'dr-ap-northeast', status: 'escalated', latencyMs: 96 }
  ]);

  let query = $state('');
  let activeTab = $state('all');
  let strictGuard = $state(true);
  let inspectOpen = $state(false);
  let selectedId = $state('ROW-101');

  const debouncedQuery = new Debounced(() => query, 150);
  const keys = new PressedKeys();

  const visibleRows = $derived(
    rows.filter((r) => {
      const tabOk = activeTab === 'all' || r.status === activeTab;
      const q = debouncedQuery.current.trim().toLowerCase();
      const qOk = !q || r.name.toLowerCase().includes(q) || r.scope.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
      return tabOk && qOk;
    })
  );

  const selectedRow = $derived(rows.find((r) => r.id === selectedId) ?? rows[0]);
  const cmdK = $derived(keys.has('Meta') && keys.has('k'));
  const routePath = $derived(page?.url?.pathname ?? '/admin/command_palette_approval_queue');

  function commitAction(rowId: string) {
    rows = rows.map((r) => (r.id === rowId ? { ...r, status: 'active' } : r));
    toast.success(`Approve Request committed for ${rowId}`);
  }
</script>

<section class="admin-shell" data-workflow="command_palette_approval_queue" data-cmdk={cmdK}>
  <header class="topbar">
    <div class="title-group">
      <ShieldCheck size={24} weight="duotone" aria-hidden="true" />
      <div>
        <p class="eyebrow">Kurogane Photonics — {routePath}</p>
        <h1>Command Palette Approval Queue</h1>
      </div>
    </div>

    <div class="toolbar">
      <label class="search-box">
        <MagnifyingGlass size={16} aria-hidden="true" />
        <input type="search" bind:value={query} placeholder="Search optical lithography telemetry..." aria-label="Search records" />
      </label>

      <div class="guard-toggle">
        <Switch.Root bind:checked={strictGuard} class="switch-root" aria-label="Strict RBAC guard">
          <Switch.Thumb class="switch-thumb" />
        </Switch.Root>
        <span>Strict Guard</span>
      </div>

      <button type="button" class="action-btn" onclick={toggleMode} aria-label="Toggle theme">
        {#if mode.current === 'dark'}
          <Sun size={18} aria-hidden="true" />
        {:else}
          <Moon size={18} aria-hidden="true" />
        {/if}
      </button>
    </div>
  </header>

  <div class="summary-strip">
    <figure class="avatar-card">
      <enhanced:img src="/assets/ops-banner.webp" alt="Kurogane Photonics operations emblem" class="ops-thumb" />
      <figcaption>
        <Icon icon="ph:database-duotone" width="16" height="16" />
        <span>{visibleRows.length} records synchronized</span>
      </figcaption>
    </figure>

    <Tabs.Root bind:value={activeTab} class="filter-tabs">
      <Tabs.List class="tabs-bar">
        <Tabs.Trigger value="all" class="tab-btn">All</Tabs.Trigger>
        <Tabs.Trigger value="active" class="tab-btn">Active</Tabs.Trigger>
        <Tabs.Trigger value="pending" class="tab-btn">Pending</Tabs.Trigger>
        <Tabs.Trigger value="escalated" class="tab-btn">Escalated</Tabs.Trigger>
      </Tabs.List>
    </Tabs.Root>
  </div>

  <div class="table-wrap">
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Resource</th>
          <th>Queue State</th>
          <th>Status</th>
          <th>Latency</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {#each visibleRows as row (row.id)}
          <tr>
            <td class="mono">{row.id}</td>
            <td>{row.name}</td>
            <td>{row.scope}</td>
            <td><span class="badge" data-status={row.status}>{row.status}</span></td>
            <td class="mono">{row.latencyMs} ms</td>
            <td class="row-actions">
              <button type="button" class="row-btn" onclick={() => commitAction(row.id)}>
                <CheckCircle size={16} aria-hidden="true" />
                Approve Request
              </button>
              <button
                type="button"
                class="row-btn"
                onclick={() => {
                  selectedId = row.id;
                  inspectOpen = true;
                }}
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                Inspect
              </button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <Dialog.Root bind:open={inspectOpen}>
    <Dialog.Portal>
      <Dialog.Overlay class="drawer-overlay" />
      <Dialog.Content class="drawer-panel">
        <Dialog.Title class="drawer-title">Audit Detail — {selectedRow.id}</Dialog.Title>
        <Dialog.Description class="drawer-desc">
          Kurogane Photonics optical lithography telemetry verification record (strict guard: {strictGuard ? 'enforced' : 'advisory'}).
        </Dialog.Description>
        <dl class="detail-grid">
          <dt>Resource</dt>
          <dd>{selectedRow.name}</dd>
          <dt>Queue State</dt>
          <dd>{selectedRow.scope}</dd>
          <dt>Latency</dt>
          <dd>{selectedRow.latencyMs} ms</dd>
        </dl>
        <Dialog.Close class="action-btn">Done</Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
</section>

<style>
  @property --ring-alpha {
    syntax: '<number>';
    inherits: false;
    initial-value: 0.35;
  }

  .admin-shell {
    --accent: oklch(0.74 0.19 205);
    --surface: oklch(0.13 0.014 250);
    --ink: oklch(0.95 0.01 245);
    min-height: 100svh;
    padding: clamp(1rem, 3vw, 2rem);
    background: var(--surface);
    color: var(--ink);
    container-type: inline-size;
    display: grid;
    gap: 1.25rem;
    align-content: start;
  }

  .topbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.25rem;
    border-radius: 1rem;
    border: 1px solid oklch(0.45 0.02 250 / var(--ring-alpha));
    background: oklch(0.18 0.015 250);
  }

  .title-group {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .eyebrow {
    margin: 0;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent);
  }

  .title-group h1 {
    margin: 0.15rem 0 0;
    font-size: clamp(1.25rem, 2.5cqi, 1.85rem);
  }

  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  }

  .search-box {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0 0.75rem;
    min-height: 44px;
    border-radius: 0.75rem;
    border: 1px solid oklch(0.45 0.02 250 / 0.45);
    background: oklch(0.13 0.015 250);
  }

  .search-box input {
    border: 0;
    background: transparent;
    color: inherit;
    min-height: 40px;
    outline: none;
  }

  .guard-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  :global(.switch-root) {
    width: 48px;
    height: 28px;
    border-radius: 999px;
    border: 1px solid oklch(0.5 0.02 250 / 0.5);
    background: oklch(0.24 0.02 250);
    padding: 2px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
  }

  :global(.switch-thumb) {
    width: 22px;
    height: 22px;
    border-radius: 999px;
    background: oklch(0.95 0.01 250);
    transition: transform 0.2s ease;
  }

  .summary-strip {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .avatar-card {
    margin: 0;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .ops-thumb {
    width: 48px;
    height: 48px;
    border-radius: 0.75rem;
    object-fit: cover;
  }

  .avatar-card figcaption {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.88rem;
  }

  :global(.tabs-bar) {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .action-btn,
  .row-btn,
  :global(.tab-btn) {
    min-width: 44px;
    min-height: 44px;
    padding: 0.45rem 0.9rem;
    border-radius: 0.65rem;
    border: 1px solid oklch(0.45 0.02 250 / 0.45);
    background: oklch(0.2 0.015 250);
    color: var(--ink);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
  }

  .table-wrap {
    overflow-x: auto;
    border-radius: 1rem;
    border: 1px solid oklch(0.42 0.02 250 / 0.35);
    background: oklch(0.16 0.015 250);
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
  }

  .data-table th,
  .data-table td {
    padding: 0.85rem 1rem;
    border-bottom: 1px solid oklch(0.35 0.02 250 / 0.35);
  }

  .mono {
    font-variant-numeric: tabular-nums;
    font-family: ui-monospace, monospace;
  }

  .row-actions {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  .badge {
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    font-size: 0.78rem;
    background: color-mix(in oklch, var(--accent) 22%, transparent);
    color: var(--accent);
  }

  :global(.drawer-overlay) {
    position: fixed;
    inset: 0;
    background: oklch(0.08 0.01 250 / 0.6);
  }

  :global(.drawer-panel) {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: min(92vw, 30rem);
    padding: 1.5rem;
    border-radius: 1rem;
    background: oklch(0.17 0.015 250);
    color: oklch(0.95 0.01 250);
    border: 1px solid oklch(0.45 0.02 250 / 0.45);
    display: grid;
    gap: 1rem;
    opacity: 1;
    transition: opacity 0.22s ease, transform 0.22s ease;

    @starting-style {
      opacity: 0;
      transform: translate(-50%, -46%);
    }
  }

  .detail-grid {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.5rem 1rem;
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    :global(.switch-thumb),
    :global(.drawer-panel) {
      transition: none;
    }
  }
</style>
