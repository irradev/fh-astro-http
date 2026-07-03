import type { APIRoute, GetStaticPaths } from 'astro';
import { getEntry } from 'astro:content';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {

    const slug = params.slug || '';

    if (slug) {
        const post = await getEntry('blog', slug);

        if (post) {

            return new Response(JSON.stringify(post), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        }

    }

    return new Response(`Post ${slug} not found`, { status: 404 });
}

export const POST: APIRoute = async ({ params, request }) => {

    const body = await request.json();
    return new Response(JSON.stringify({
        "method": request.method,
        ...body
    }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}

export const PUT: APIRoute = async ({ params, request }) => {

    const body = await request.json();
    return new Response(JSON.stringify({
        "method": request.method,
        ...body
    }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}
export const PATCH: APIRoute = async ({ params, request }) => {

    const body = await request.json();
    return new Response(JSON.stringify({
        "method": request.method,
        ...body
    }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}
export const DELETE: APIRoute = async ({ params, request }) => {

    const body = await request.json();
    return new Response(JSON.stringify({
        "method": request.method,
        ...body
    }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}


// export const getStaticPaths: GetStaticPaths = async () => {
//     return [
//         {
//             params: { slug: 'first-post' },
//         },
//         {
//             params: { slug: 'post-2' },
//         },
//     ];
// }