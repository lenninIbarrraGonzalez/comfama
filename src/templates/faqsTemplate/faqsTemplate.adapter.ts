import { FaqsTemplateProps, FaqsTemplateQueryType } from './faqsTemplate.types';

export const faqsTemplateAdapter: (
    data: FaqsTemplateQueryType
) => FaqsTemplateProps = (data) => ({
    title: data.allContentfulContenidoFaQs.nodes[0].titulo,
    questions: data.allContentfulContenidoFaQs.nodes[0].elementos.map(
        (element) => ({
            id: element.contentful_id,
            title: element.titulo,
            content: {
                raw: element.descripcion.raw,
                references: element.descripcion.references.map((reference) => ({
                    id: reference.contentful_id,
                    title: reference.title,
                    description: reference.description,
                    url: reference.url,
                })),
            },
        })
    ),
});
