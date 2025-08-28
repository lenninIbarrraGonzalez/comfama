import { richContent } from '@/components/richText/richText.types';

export type NoticiasTemplateProps = {
    title: string;
    excerpt: string;
    bannerImg: string;
    content: richContent;
    related: {
        id: string;
        link: string;
        title: string;
        imageUrl: string;
    }[];
};

export type NoticiasTemplateQueryType = {
    allContentfulContenidoNoticia: {
        nodes: {
            contentful_id: string;
            titulo: string;
            extracto: string;
            banner: {
                contentful_id: string;
                filename: string;
                url: string;
            };
            contenido: {
                raw: string;
            };
            noticiasRelacionadas: {
                contentful_id: string;
                slug: string;
                contenido: {
                    titulo: string;
                    banner: {
                        url: string;
                    };
                };
            }[];
        }[];
    };
};
