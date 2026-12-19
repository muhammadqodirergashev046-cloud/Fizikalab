import mongoose from 'mongoose';
import { topicsData } from '../seed/topics.data.js';

function matchesFilter(doc, filter = {}) {
  for (const [key, val] of Object.entries(filter)) {
    if (key === '$or' && Array.isArray(val)) {
      if (!val.some((sub) => matchesFilter(doc, sub))) return false;
      continue;
    }
    if (val instanceof RegExp) {
      if (!val.test(String(doc[key] ?? ''))) return false;
      continue;
    }
    if (doc[key] !== val) return false;
  }
  return true;
}

class InMemoryQuery {
  constructor(items, single = false) {
    this.items = items;
    this.single = single;
    this.excluded = new Set();
    this.sortSpec = null;
  }

  select(fields) {
    if (typeof fields === 'string') {
      for (const part of fields.split(/\s+/)) {
        if (part.startsWith('-')) this.excluded.add(part.slice(1));
      }
    }
    return this;
  }

  sort(spec) {
    this.sortSpec = spec;
    return this;
  }

  lean() {
    return this;
  }

  async exec() {
    const project = (doc) => {
      const copy = { ...doc };
      for (const key of this.excluded) delete copy[key];
      return copy;
    };

    if (this.single) {
      return this.items[0] ? project(this.items[0]) : null;
    }

    const result = this.items.map(project);
    if (this.sortSpec) {
      const entries = Object.entries(this.sortSpec);
      result.sort((a, b) => {
        for (const [field, dir] of entries) {
          const av = a[field] ?? '';
          const bv = b[field] ?? '';
          if (av < bv) return -1 * dir;
          if (av > bv) return 1 * dir;
        }
        return 0;
      });
    }
    return result;
  }
}

export function createInMemoryTopicModel() {
  const now = new Date().toISOString();
  const docs = topicsData.map((t) => ({
    _id: new mongoose.Types.ObjectId().toString(),
    shortDescription: '',
    content: '',
    formulas: [],
    simulationKey: '',
    icon: '',
    coverImage: '',
    difficulty: 'easy',
    order: 0,
    ...t,
    isPublished: true,
    createdAt: now,
    updatedAt: now,
  }));

  return {
    find(filter = {}) {
      return new InMemoryQuery(docs.filter((d) => matchesFilter(d, filter)), false);
    },
    findOne(filter = {}) {
      const found = docs.find((d) => matchesFilter(d, filter));
      return new InMemoryQuery(found ? [found] : [], true);
    },
    async distinct(field, filter = {}) {
      const set = new Set();
      for (const d of docs) {
        if (matchesFilter(d, filter) && d[field] !== undefined) set.add(d[field]);
      }
      return Array.from(set);
    },
    async create(dto) {
      const slug = String(dto.slug || '').toLowerCase().trim();
      if (docs.some((d) => d.slug === slug)) {
        const err = new Error('Duplicate slug');
        err.code = 11000;
        throw err;
      }
      const ts = new Date().toISOString();
      const doc = {
        _id: new mongoose.Types.ObjectId().toString(),
        shortDescription: '',
        content: '',
        formulas: [],
        simulationKey: '',
        icon: '',
        coverImage: '',
        difficulty: 'easy',
        order: 0,
        isPublished: true,
        ...dto,
        slug,
        createdAt: ts,
        updatedAt: ts,
      };
      docs.push(doc);
      return { ...doc };
    },
    findByIdAndUpdate(id, dto) {
      return {
        exec: async () => {
          const idx = docs.findIndex((d) => d._id === String(id));
          if (idx === -1) return null;
          if (dto.slug) {
            const slug = String(dto.slug).toLowerCase().trim();
            if (docs.some((d, i) => i !== idx && d.slug === slug)) {
              const err = new Error('Duplicate slug');
              err.code = 11000;
              throw err;
            }
            dto = { ...dto, slug };
          }
          docs[idx] = { ...docs[idx], ...dto, updatedAt: new Date().toISOString() };
          return { ...docs[idx] };
        },
      };
    },
    findByIdAndDelete(id) {
      return {
        exec: async () => {
          const idx = docs.findIndex((d) => d._id === String(id));
          if (idx === -1) return null;
          const [removed] = docs.splice(idx, 1);
          return removed;
        },
      };
    },
  };
}
