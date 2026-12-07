import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';
import { POST_TAG } from '@/lib/sanity';

// Sanity publish webhook → refresh the sitemap, /blog and the post page without a redeploy.
// Webhook projection must be: { _type, "slug": slug.current }
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: 'SANITY_REVALIDATE_SECRET is not configured' }, { status: 500 });
  }

  try {
    // Also waits for Content Lake eventual consistency, so the refetch sees the new document.
    const { isValidSignature, body } = await parseBody<{ _type?: string; slug?: string | null }>(req, secret, true);

    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
    }
    if (body?._type !== 'post') {
      return NextResponse.json({ message: 'Ignored: not a post' }, { status: 200 });
    }

    const paths = ['/sitemap.xml', '/blog'];
    if (body.slug) paths.push(`/blog/${body.slug}`);

    revalidateTag(POST_TAG);
    paths.forEach((path) => revalidatePath(path));

    return NextResponse.json({ revalidated: true, paths });
  } catch (error) {
    console.error('revalidate webhook error:', error);
    return NextResponse.json({ message: 'Bad request' }, { status: 400 });
  }
}
