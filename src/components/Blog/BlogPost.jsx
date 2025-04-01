import React from 'react';

const BlogPost = ({ post }) => {
    return (
        <article className="blog-post">
            <h2>{post.title}</h2>
            <div className="meta">
                <time dateTime={post.date}>{post.date}</time>
                <span className="author">By {post.author}</span>
            </div>
            <div className="content" dangerouslySetInnerHTML={{ __html: post.content }} />
            
            {/* Add structured data for blog posts */}
            <script type="application/ld+json">
                {`
                    {
                        "@context": "https://schema.org",
                        "@type": "BlogPosting",
                        "headline": "${post.title}",
                        "datePublished": "${post.date}",
                        "author": {
                            "@type": "Person",
                            "name": "${post.author}"
                        }
                    }
                `}
            </script>
        </article>
    );
};

export default BlogPost; 