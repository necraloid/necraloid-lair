import {config, fields, collection} from "@keystatic/core";

const today = new Date().toISOString().substring(0, 10);

export default config({
    storage: {
        kind: "local",
    },
    ui: {
        brand: {
            name: "Necraloid's lair",
        },
    },
    collections: {
        posts: collection({
            label: "Posts",
            slugField: "title",
            path: "posts/content/md/*",
            format: {contentField: "content"},
            schema: {
                title: fields.slug({name: {label: "Title"}}),
                publishedDate: fields.date({
                    label: "Published date",
                    defaultValue: {kind: "today"},
                    validation: {isRequired: true}
                }),
                content: fields.markdoc({
                    label: "Content",
                    options: {
                        image: {
                            directory: "/posts/content/images",
                            publicPath: "/posts/content/images",
                        },
                    },
                }),
            },
        }),
    },
});
