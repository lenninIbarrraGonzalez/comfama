import AccordionFaqs from '@/components/AccordionFaqs';
import MainLayout from '@/layouts/MainLayout';
import { Container, Typography } from '@comfama/comfama-ui';
import { graphql, HeadFC, HeadProps, PageProps } from 'gatsby';
import React from 'react';
import { faqsTemplateAdapter } from './faqsTemplate.adapter';
import { FaqsTemplateQueryType } from './faqsTemplate.types';
import { RichText } from '@/components/richText/RichText';

const FaqsTemplate: React.FC<PageProps<FaqsTemplateQueryType>> = ({ data }) => {
    const { title, questions } = faqsTemplateAdapter(data);
    return (
        <MainLayout>
            <Container
                component="section"
                id="s-preguntas-frecuentes"
                sx={{ pt: 4, mb: 8 }}
            >
                <Typography variant="h2" component="h1" align="center" mb={4}>
                    {title}
                </Typography>
                <div>
                    {questions.map(({ id, title, content }) => (
                        <AccordionFaqs
                            key={id}
                            title={title}
                            content={<RichText content={content} />}
                        />
                    ))}
                </div>
            </Container>
        </MainLayout>
    );
};

export default FaqsTemplate;

export const Head: HeadFC<FaqsTemplateQueryType> = ({
    data,
}: HeadProps<FaqsTemplateQueryType>) => {
    const { title } = faqsTemplateAdapter(data);
    return <title>Comfama | {title}</title>;
};

// export const query = graphql`
//     query ($contentId: String!) {
//         allContentfulContenidoFaQs(
//             filter: { contentful_id: { eq: $contentId } }
//         ) {
//             nodes {
//                 contentful_id
//                 titulo
//                 elementos {
//                     contentful_id
//                     titulo
//                     descripcion {
//                         raw
//                         references {
//                             contentful_id
//                             title
//                             description
//                             url
//                         }
//                     }
//                 }
//             }
//         }
//     }
// `;
