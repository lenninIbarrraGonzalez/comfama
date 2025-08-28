import {
    NoticiasTemplateProps,
    NoticiasTemplateQueryType,
} from './noticiasTemplate.types';

export const noticiasTemplateAdapter: (
    data: NoticiasTemplateQueryType
) => NoticiasTemplateProps = (data) => {
    return {
        title: data.allContentfulContenidoNoticia.nodes[0].titulo,
        excerpt: data.allContentfulContenidoNoticia.nodes[0].extracto,
        bannerImg: data.allContentfulContenidoNoticia.nodes[0].banner.url,
        content: {
            raw: data.allContentfulContenidoNoticia.nodes[0].contenido.raw,
            // TODO: Add support for references
        },
        related:
            data.allContentfulContenidoNoticia.nodes[0].noticiasRelacionadas.map(
                (noticia) => ({
                    id: noticia.contentful_id,
                    link: noticia.slug,
                    title: noticia.contenido.titulo,
                    imageUrl: noticia.contenido.banner.url,
                })
            ),
    };
};
