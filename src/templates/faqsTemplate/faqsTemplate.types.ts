import { richContent } from '@/components/richText/richText.types';

export type FaqsTemplateProps = {
    title: string;
    questions: {
        id: string;
        title: string;
        content: richContent;
    }[];
};

export type FaqsTemplateQueryType = {
    allContentfulContenidoFaQs: {
        nodes: {
            contentful_id: string;
            titulo: string;
            elementos: {
                contentful_id: string;
                titulo: string;
                descripcion: {
                    raw: string;
                    references: {
                        contentful_id: string;
                        title: string;
                        description: string;
                        url: string;
                    }[];
                };
            }[];
        }[];
    };
};
