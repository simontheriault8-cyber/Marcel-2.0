import { ChangeDetectionStrategy, Component, EventEmitter, Output, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../i18n';
import { CHANGELOG_ENTRIES } from '../data/changelog.data';
import { ChangelogCategory, ChangelogEntry } from '../models/changelog.models';

type CategoryFilter = 'all' | ChangelogCategory;

@Component({
  selector: 'app-changelog',
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen w-full bg-slate-100 flex flex-col justify-between text-slate-800">
      <!-- Top Bar -->
      <header class="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between gap-4 shrink-0 sticky top-0 z-20">
        <div class="flex items-center gap-3 min-w-0">
          <button
            type="button"
            (click)="close.emit()"
            class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-xs font-bold border border-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-indigo-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>{{ i18n.t('changelog.backBtn') }}</span>
          </button>

          <div class="min-w-0">
            <h1 class="text-base font-black text-slate-900 leading-tight truncate">
              {{ i18n.t('changelog.title') }}
            </h1>
            <p class="text-xs text-slate-500 truncate">
              {{ i18n.t('changelog.subtitle') }}
            </p>
          </div>
        </div>

        <div class="flex items-center bg-slate-100 border border-slate-200 rounded-xl p-1 shrink-0">
          <button
            type="button"
            (click)="i18n.setLang('fr')"
            [class.bg-indigo-600]="i18n.lang() === 'fr'"
            [class.text-white]="i18n.lang() === 'fr'"
            [class.font-black]="i18n.lang() === 'fr'"
            [class.text-slate-600]="i18n.lang() !== 'fr'"
            class="px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none whitespace-nowrap shrink-0"
          >
            FR
          </button>
          <button
            type="button"
            (click)="i18n.setLang('en')"
            [class.bg-indigo-600]="i18n.lang() === 'en'"
            [class.text-white]="i18n.lang() === 'en'"
            [class.font-black]="i18n.lang() === 'en'"
            [class.text-slate-600]="i18n.lang() !== 'en'"
            class="px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none whitespace-nowrap shrink-0"
          >
            EN
          </button>
        </div>
      </header>

      <!-- Main Viewport -->
      <main class="flex-1 px-4 sm:px-6 py-8">
        <div class="max-w-4xl mx-auto space-y-6">
          <!-- Controls Toolbar -->
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <!-- Category Segmented Filter -->
            <div class="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl">
              @for (tab of filterTabs; track tab.id) {
                <button
                  type="button"
                  (click)="activeCategory.set(tab.id)"
                  [class.bg-indigo-600]="activeCategory() === tab.id"
                  [class.text-white]="activeCategory() === tab.id"
                  [class.text-slate-600]="activeCategory() !== tab.id"
                  [class.hover:text-slate-900]="activeCategory() !== tab.id"
                  [class.hover:bg-slate-50]="activeCategory() !== tab.id"
                  class="px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  {{ i18n.t(tab.labelKey) }}
                </button>
              }
            </div>

            <!-- Live Search & Count -->
            <div class="flex items-center gap-3 flex-1 md:max-w-sm">
              <div class="relative flex-1">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  [ngModel]="searchQuery()"
                  (ngModelChange)="searchQuery.set($event)"
                  [placeholder]="i18n.t('changelog.searchPlaceholder')"
                  class="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
                @if (searchQuery().trim().length > 0) {
                  <button
                    type="button"
                    (click)="searchQuery.set('')"
                    [title]="i18n.t('changelog.clearSearch')"
                    class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                }
              </div>

              <span class="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                {{ entryCountLabel() }}
              </span>
            </div>
          </div>

          <!-- Entries List Container (Single Elevation, Clean Hairline Dividers) -->
          @if (filteredEntries().length > 0) {
            <section class="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden">
              @for (entry of filteredEntries(); track entry.id) {
                <article class="p-6 hover:bg-slate-50/70 transition-colors">
                  <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs mb-2">
                    <time [attr.datetime]="entry.date" class="font-mono font-semibold text-slate-600 tabular-nums">
                      {{ entry.date }}
                    </time>
                    <span aria-hidden="true" class="text-slate-300">·</span>
                    <span [class]="getCategoryTextClass(entry.category)" class="font-bold">
                      {{ i18n.t('changelog.category.' + entry.category) }}
                    </span>
                    <span aria-hidden="true" class="text-slate-300">·</span>
                    <span class="font-medium text-slate-500">
                      {{ i18n.t('changelog.scope.' + entry.scope) }}
                    </span>
                  </div>

                  <h2 class="text-base font-bold text-slate-900 leading-snug mb-1.5">
                    {{ i18n.t(entry.titleKey) }}
                  </h2>
                  <p class="text-sm text-slate-600 leading-relaxed max-w-3xl">
                    {{ i18n.t(entry.summaryKey) }}
                  </p>
                </article>
              }
            </section>
          } @else {
            <!-- Empty State -->
            <div class="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
              <div class="w-12 h-12 mx-auto rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div class="space-y-1 max-w-md mx-auto">
                <h2 class="text-base font-bold text-slate-900">
                  {{ i18n.t('changelog.emptyTitle') }}
                </h2>
                <p class="text-sm text-slate-500">
                  {{ i18n.t('changelog.emptyDesc') }}
                </p>
              </div>
              <button
                type="button"
                (click)="resetFilters()"
                class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {{ i18n.t('changelog.resetFilters') }}
              </button>
            </div>
          }
        </div>
      </main>

      <!-- Footer -->
      <footer class="py-4 text-center text-xs text-slate-400">
        {{ i18n.t('changelog.footer') }}
      </footer>
    </div>
  `,
})
export class ChangelogComponent {
  public i18n = inject(TranslationService);
  @Output() close = new EventEmitter<void>();

  readonly activeCategory = signal<CategoryFilter>('all');
  readonly searchQuery = signal<string>('');

  readonly filterTabs: { id: CategoryFilter; labelKey: string }[] = [
    { id: 'all', labelKey: 'changelog.filterAll' },
    { id: 'added', labelKey: 'changelog.filterAdded' },
    { id: 'changed', labelKey: 'changelog.filterChanged' },
    { id: 'fixed', labelKey: 'changelog.filterFixed' },
    { id: 'removed', labelKey: 'changelog.filterRemoved' },
  ];

  readonly filteredEntries = computed<ChangelogEntry[]>(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return CHANGELOG_ENTRIES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) {
        return false;
      }
      if (!query) {
        return true;
      }
      const title = this.i18n.t(entry.titleKey).toLowerCase();
      const summary = this.i18n.t(entry.summaryKey).toLowerCase();
      const scope = this.i18n.t('changelog.scope.' + entry.scope).toLowerCase();
      const categoryLabel = this.i18n.t('changelog.category.' + entry.category).toLowerCase();
      return (
        entry.date.includes(query) ||
        title.includes(query) ||
        summary.includes(query) ||
        scope.includes(query) ||
        categoryLabel.includes(query)
      );
    });
  });

  readonly entryCountLabel = computed(() => {
    const count = this.filteredEntries().length;
    return this.i18n.t(count <= 1 ? 'changelog.countSingle' : 'changelog.countPlural', { count });
  });

  getCategoryTextClass(category: ChangelogCategory): string {
    switch (category) {
      case 'added':
        return 'text-emerald-700';
      case 'changed':
        return 'text-indigo-700';
      case 'fixed':
        return 'text-amber-700';
      case 'removed':
        return 'text-rose-700';
    }
  }

  resetFilters() {
    this.activeCategory.set('all');
    this.searchQuery.set('');
  }
}
