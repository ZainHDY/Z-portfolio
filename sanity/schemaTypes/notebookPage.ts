import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'notebookPage',
  title: 'Notebook Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Page title', type: 'localizedText', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'text', title: 'Text', type: 'object',
      description: 'Plain text. About 22 characters fit on a line and 9 lines on a page; longer text flows onto the next page automatically.',
      fields: [
        { name: 'en', title: 'English', type: 'text', rows: 8 },
        { name: 'ar', title: 'Arabic', type: 'text', rows: 8 },
      ],
    }),
    defineField({ name: 'order', title: 'Order', type: 'number', initialValue: 0 }),
  ],
  orderings: [{ title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.en' } },
});
