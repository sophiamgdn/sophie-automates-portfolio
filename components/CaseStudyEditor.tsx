
'use client';

import { useState } from 'react';
import MarkdownField from '@/components/MarkdownField';

type BlockType =
  | 'text'
  | 'image'
  | 'gallery'
  | 'workflow'
  | 'comparison'
  | 'metrics'
  | 'video'
  | 'callout';

type Item = {
  label?: string;
  detail?: string;
  tool?: string;
  value?: string;
  src?: string;
  alt?: string;
  caption?: string;
};

type ContentBlock = {
  type: BlockType;
  title?: string;
  body?: string;
  src?: string;
  alt?: string;
  caption?: string;
  url?: string;
  before?: string;
  after?: string;
  images?: Item[];
  steps?: Item[];
  items?: Item[];
};

const blockTypes: {
  type: BlockType;
  label: string;
  description: string;
}[] = [
  { type: 'text', label: 'Text', description: 'Headings and descriptions' },
  { type: 'image', label: 'Image', description: 'One project image' },
  { type: 'gallery', label: 'Gallery', description: 'Multiple project images' },
  { type: 'workflow', label: 'Workflow', description: 'Process steps and tools' },
  { type: 'comparison', label: 'Comparison', description: 'Before and after' },
  { type: 'metrics', label: 'Metrics', description: 'Results and statistics' },
  { type: 'video', label: 'Video', description: 'Video demonstration' },
  { type: 'callout', label: 'Callout', description: 'Highlighted information' }
];

const inputClass =
  'mt-1 w-full min-h-[44px] rounded-xl border border-[#767B86] bg-white px-3 py-2 text-[15px] text-ink outline-none focus:border-[#0A55D6] focus:ring-4 focus:ring-blue-100';

const labelClass = 'block text-sm font-medium text-ink';

function TextField({
  label,
  value,
  onChange,
  placeholder
}: {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className={labelClass}>
      {label}
      <input
        className={inputClass}
        value={value || ''}
        onChange={event => onChange(event.target.value)}
        placeholder={placeholder}
        list={/URL/i.test(label) && !/YouTube/i.test(label) ? 'media-urls' : undefined}
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange, placeholder }: { label: string; value?: string; onChange: (value: string) => void; placeholder?: string }) {
  return <MarkdownField label={label} value={value} onChange={onChange} placeholder={placeholder} />;
}

function createBlock(type: BlockType): ContentBlock {
  const base: ContentBlock = { type, title: '' };

  switch (type) {
    case 'text':
    case 'callout':
      return { ...base, body: '' };

    case 'image':
      return { ...base, src: '', alt: '', caption: '' };

    case 'gallery':
      return { ...base, images: [] };

    case 'workflow':
      return { ...base, steps: [] };

    case 'comparison':
      return { ...base, before: '', after: '' };

    case 'metrics':
      return { ...base, items: [] };

    case 'video':
      return { ...base, url: '', caption: '' };

    default:
      return base;
  }
}

function normalizeBlocks(value: unknown): ContentBlock[] {
  if (!Array.isArray(value)) return [];

  const validTypes = blockTypes.map(item => item.type);

  return value.filter(
    (block): block is ContentBlock =>
      Boolean(
        block &&
        typeof block === 'object' &&
        validTypes.includes((block as ContentBlock).type)
      )
  );
}

export default function CaseStudyEditor({
  initialBlocks = []
}: {
  initialBlocks?: unknown;
}) {
  const [blocks, setBlocks] = useState<ContentBlock[]>(
    () => normalizeBlocks(initialBlocks)
  );

  const [addingBlock, setAddingBlock] = useState(false);

  function updateBlock(index: number, changes: Partial<ContentBlock>) {
    setBlocks(current =>
      current.map((block, i) =>
        i === index ? { ...block, ...changes } : block
      )
    );
  }

  function updateItem(
    blockIndex: number,
    collection: 'images' | 'steps' | 'items',
    itemIndex: number,
    changes: Partial<Item>
  ) {
    setBlocks(current =>
      current.map((block, i) => {
        if (i !== blockIndex) return block;

        const list = [...(block[collection] || [])];

        list[itemIndex] = {
          ...list[itemIndex],
          ...changes
        };

        return { ...block, [collection]: list };
      })
    );
  }

  function addItem(
    blockIndex: number,
    collection: 'images' | 'steps' | 'items'
  ) {
    setBlocks(current =>
      current.map((block, i) => {
        if (i !== blockIndex) return block;

        return {
          ...block,
          [collection]: [
            ...(block[collection] || []),
            {}
          ]
        };
      })
    );
  }

  function removeItem(
    blockIndex: number,
    collection: 'images' | 'steps' | 'items',
    itemIndex: number
  ) {
    setBlocks(current =>
      current.map((block, i) => {
        if (i !== blockIndex) return block;

        return {
          ...block,
          [collection]: (block[collection] || []).filter(
            (_, j) => j !== itemIndex
          )
        };
      })
    );
  }

  function moveBlock(index: number, direction: -1 | 1) {
    const target = index + direction;

    if (target < 0 || target >= blocks.length) return;

    setBlocks(current => {
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function removeBlock(index: number) {
    setBlocks(current => current.filter((_, i) => i !== index));
  }

  function addBlock(type: BlockType) {
    setBlocks(current => [...current, createBlock(type)]);
    setAddingBlock(false);
  }

  return (
    <div className="md:col-span-2 space-y-5">
      <input
        type="hidden"
        name="content_blocks"
        value={JSON.stringify(blocks)}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl">
            Case Study Content
          </h3>
          <p className="mt-1 text-sm text-muted">
            Build your project story using individual content blocks.
          </p>
        </div>

        <span className="text-sm text-muted">
          {blocks.length} {blocks.length === 1 ? 'block' : 'blocks'}
        </span>
      </div>

      {blocks.length === 0 && (
        <div className="rounded-lg border border-dashed border-line bg-card p-8 text-center">
          <p className="font-serif text-xl">
            Start building your case study
          </p>
          <p className="mt-2 text-sm text-muted">
            Add your first content block to begin.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {blocks.map((block, index) => (
          <section
            key={index}
            className="rounded-lg border border-line bg-card p-4"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-[#0A55D6]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h4 className="font-medium capitalize">
                    {block.type} block
                  </h4>
                  <p className="text-sm text-muted">
                    {blockTypes.find(x => x.type === block.type)?.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => moveBlock(index, -1)}
                  disabled={index === 0}
                  className="rounded border border-line min-h-[44px] min-w-[44px] px-3 text-sm disabled:opacity-30"
                  aria-label="Move block up"
                >
                  ↑
                </button>

                <button
                  type="button"
                  onClick={() => moveBlock(index, 1)}
                  disabled={index === blocks.length - 1}
                  className="rounded border border-line min-h-[44px] min-w-[44px] px-3 text-sm disabled:opacity-30"
                  aria-label="Move block down"
                >
                  ↓
                </button>

                <button
                  type="button"
                  onClick={() => removeBlock(index)}
                  className="rounded border border-red-200 min-h-[44px] min-w-[44px] px-3 text-sm text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {(
                  <TextField
                    label={['image', 'video', 'gallery'].includes(block.type) ? 'Section title (optional)' : 'Section heading'}
                    value={block.title}
                    onChange={value =>
                      updateBlock(index, { title: value })
                    }
                    placeholder="Enter a heading"
                  />
                )}

              {(block.type === 'text' ||
                block.type === 'callout') && (
                <TextAreaField
                  label="Content"
                  value={block.body}
                  onChange={value =>
                    updateBlock(index, { body: value })
                  }
                  placeholder="Write your content..."
                />
              )}

              {block.type === 'image' && (
                <>
                  <TextField
                    label="Image URL"
                    value={block.src}
                    onChange={value =>
                      updateBlock(index, { src: value })
                    }
                    placeholder="https://..."
                  />

                  <TextField
                    label="Image description"
                    value={block.alt}
                    onChange={value =>
                      updateBlock(index, { alt: value })
                    }
                  />

                  <TextField
                    label="Caption"
                    value={block.caption}
                    onChange={value =>
                      updateBlock(index, { caption: value })
                    }
                  />
                </>
              )}

              {block.type === 'gallery' && (
                <div className="space-y-3">
                  {(block.images || []).map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="space-y-3 rounded-md border border-line p-3"
                    >
                      <p className="text-sm font-medium">
                        Image {itemIndex + 1}
                      </p>

                      <TextField
                        label="Image URL"
                        value={item.src}
                        onChange={value =>
                          updateItem(index, 'images', itemIndex, {
                            src: value
                          })
                        }
                      />

                      <TextField
                        label="Alt text"
                        value={item.alt}
                        onChange={value =>
                          updateItem(index, 'images', itemIndex, {
                            alt: value
                          })
                        }
                      />

                      <TextField
                        label="Caption"
                        value={item.caption}
                        onChange={value =>
                          updateItem(index, 'images', itemIndex, {
                            caption: value
                          })
                        }
                      />

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(index, 'images', itemIndex)
                        }
                        className="text-sm text-red-700"
                      >
                        Remove image
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addItem(index, 'images')}
                    className="rounded border border-line min-h-[44px] px-4 text-sm"
                  >
                    + Add image
                  </button>
                </div>
              )}

              {block.type === 'workflow' && (
                <div className="space-y-3">
                  {(block.steps || []).map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="space-y-3 rounded-md border border-line p-3"
                    >
                      <p className="text-sm font-medium">
                        Workflow step {itemIndex + 1}
                      </p>

                      <TextField
                        label="Step name"
                        value={item.label}
                        onChange={value =>
                          updateItem(index, 'steps', itemIndex, {
                            label: value
                          })
                        }
                      />

                      <TextField
                        label="Tool"
                        value={item.tool}
                        onChange={value =>
                          updateItem(index, 'steps', itemIndex, {
                            tool: value
                          })
                        }
                      />

                      <TextAreaField
                        label="Description"
                        value={item.detail}
                        onChange={value =>
                          updateItem(index, 'steps', itemIndex, {
                            detail: value
                          })
                        }
                      />

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(index, 'steps', itemIndex)
                        }
                        className="text-sm text-red-700"
                      >
                        Remove step
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addItem(index, 'steps')}
                    className="rounded border border-line min-h-[44px] px-4 text-sm"
                  >
                    + Add workflow step
                  </button>
                </div>
              )}

              {block.type === 'comparison' && (
                <div className="grid gap-3 md:grid-cols-2">
                  <TextAreaField
                    label="Before"
                    value={block.before}
                    onChange={value =>
                      updateBlock(index, { before: value })
                    }
                  />

                  <TextAreaField
                    label="After"
                    value={block.after}
                    onChange={value =>
                      updateBlock(index, { after: value })
                    }
                  />
                </div>
              )}

              {block.type === 'metrics' && (
                <div className="space-y-3">
                  {(block.items || []).map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="space-y-3 rounded-md border border-line p-3"
                    >
                      <p className="text-sm font-medium">
                        Metric {itemIndex + 1}
                      </p>

                      <TextField
                        label="Value"
                        value={item.value}
                        onChange={value =>
                          updateItem(index, 'items', itemIndex, {
                            value
                          })
                        }
                        placeholder="e.g. 80%"
                      />

                      <TextField
                        label="Label"
                        value={item.label}
                        onChange={value =>
                          updateItem(index, 'items', itemIndex, {
                            label: value
                          })
                        }
                      />

                      <TextField
                        label="Explanation"
                        value={item.detail}
                        onChange={value =>
                          updateItem(index, 'items', itemIndex, {
                            detail: value
                          })
                        }
                      />

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(index, 'items', itemIndex)
                        }
                        className="text-sm text-red-700"
                      >
                        Remove metric
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addItem(index, 'items')}
                    className="rounded border border-line min-h-[44px] px-4 text-sm"
                  >
                    + Add metric
                  </button>
                </div>
              )}

              {block.type === 'video' && (
                <>
                  <TextField
                    label="YouTube or Vimeo URL"
                    value={block.url}
                    onChange={value =>
                      updateBlock(index, { url: value })
                    }
                    placeholder="https://..."
                  />

                  <TextField
                    label="Caption"
                    value={block.caption}
                    onChange={value =>
                      updateBlock(index, { caption: value })
                    }
                  />
                </>
              )}
            </div>
          </section>
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={() => setAddingBlock(value => !value)}
          className="w-full rounded-lg border border-dashed border-line px-4 py-4 text-sm font-medium transition hover:border-blue-600 hover:bg-card"
        >
          {addingBlock ? 'Close block selector' : '+ Add content block'}
        </button>

        {addingBlock && (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {blockTypes.map(item => (
              <button
                key={item.type}
                type="button"
                onClick={() => addBlock(item.type)}
                className="rounded-lg border border-line bg-card p-3 text-left transition hover:border-blue-600"
              >
                <span className="block text-sm font-medium">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {item.description}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
