import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'linkItem',
  title: 'Link in bio',
  type: 'document',
  description: 'Entries under "From our posts" on /links. The three newest active ones are shown.',
  fields: [
    defineField({ name: 'titleSk', title: 'Title (Slovak)', type: 'string', validation: (Rule) => Rule.required().max(80) }),
    defineField({ name: 'titleEn', title: 'Title (English)', type: 'string', validation: (Rule) => Rule.max(80) }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'string',
      description: 'The page the post talks about, e.g. https://www.dunajmedia.sk/blog/… Do not add UTM tags.',
      validation: (Rule) =>
        Rule.required().custom((value?: string) => {
          if (!value) return true;
          if (/[?&]utm_/.test(value)) return 'Remove the UTM tags: they would overwrite Instagram as the visit source';
          return /^(https:\/\/|\/(?!\/))\S+$/.test(value) || 'Start with https:// or /';
        }),
    }),
    defineField({ name: 'image', title: 'Post picture', type: 'image', options: { hotspot: true }, validation: (Rule) => Rule.required() }),
    defineField({
      name: 'date',
      title: 'Post date',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'active', title: 'Show on the page', type: 'boolean', initialValue: true }),
  ],
  preview: { select: { title: 'titleSk', subtitle: 'url', media: 'image' } },
});
