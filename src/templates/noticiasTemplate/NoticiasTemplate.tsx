import MainLayout from '@/layouts/MainLayout';
import {
    BannerCta,
    CardSix,
    Container,
    Divider,
    Grid,
    Typography,
} from '@comfama/comfama-ui';
import { graphql, HeadFC, HeadProps, PageProps, withPrefix } from 'gatsby';
import React from 'react';
import { noticiasTemplateAdapter } from './noticiasTemplate.adapter';
import { NoticiasTemplateQueryType } from './noticiasTemplate.types';
import { RichText } from '@/components/richText/RichText';

const NoticiasTemplate: React.FC<PageProps<NoticiasTemplateQueryType>> = ({
    data,
}) => {
    const { title, excerpt, bannerImg, content, related } =
        noticiasTemplateAdapter(data);
    return (
        <MainLayout>
            <BannerCta
                title={{
                    content: title,
                    variant: 'h1',
                }}
                description={excerpt}
                mediaUrl={bannerImg}
            />
            <Container sx={{ py: 8 }}>
                <RichText content={content} />
                <Divider />
                <Typography variant="h2" mt={4} mb={2}>
                    Relacionados
                </Typography>
                <Grid container spacing={4}>
                    {related?.map((noticia) => (
                        <Grid item key={noticia.id} xs={12} sm={6} md={4}>
                            <CardSix
                                mediaUrl={noticia.imageUrl}
                                title={noticia.title}
                                cta={{
                                    action: withPrefix(noticia.link),
                                    label: 'Ver más',
                                }}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </MainLayout>
    );
};

export default NoticiasTemplate;

export const Head: HeadFC<NoticiasTemplateQueryType> = ({
    data,
}: HeadProps<NoticiasTemplateQueryType>) => {
    const { title } = noticiasTemplateAdapter(data);
    return <title>Comfama | {title}</title>;
};

// export const query = graphql`
//     query ($contentId: String!) {
//         allContentfulContenidoNoticia(
//             filter: { contentful_id: { eq: $contentId } }
//         ) {
//             nodes {
//                 contentful_id
//                 titulo
//                 extracto
//                 banner {
//                     contentful_id
//                     filename
//                     url
//                 }
//                 contenido {
//                     raw
//                 }
//                 noticiasRelacionadas {
//                     contentful_id
//                     slug
//                     contenido {
//                         ... on ContentfulContenidoNoticia {
//                             titulo
//                             banner {
//                                 url
//                             }
//                         }
//                     }
//                 }
//             }
//         }
//     }
// `;
