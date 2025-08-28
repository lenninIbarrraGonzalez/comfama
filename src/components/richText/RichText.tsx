import { Divider, Link, Typography } from '@comfama/comfama-ui';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { BLOCKS, INLINES, MARKS } from '@contentful/rich-text-types';
import React, { FC } from 'react';
import { richContent } from './richText.types';

interface Props {
    content: richContent;
}

export const RichText: FC<Props> = ({ content: { raw, references } }) => {
    return (
        <>
            {documentToReactComponents(JSON.parse(raw), {
                renderMark: {
                    [MARKS.BOLD]: (text) => <strong>{text}</strong>,
                    [MARKS.ITALIC]: (text) => <em>{text}</em>,
                    [MARKS.UNDERLINE]: (text) => <u>{text}</u>,
                },
                renderNode: {
                    [BLOCKS.HEADING_1]: (_node, children) => (
                        <Typography variant="h1" mb={3}>
                            {children}
                        </Typography>
                    ),
                    [BLOCKS.HEADING_2]: (_node, children) => (
                        <Typography variant="h2" mb={3}>
                            {children}
                        </Typography>
                    ),
                    [BLOCKS.HEADING_3]: (_node, children) => (
                        <Typography variant="h3" mb={2}>
                            {children}
                        </Typography>
                    ),
                    [BLOCKS.HEADING_4]: (_node, children) => (
                        <Typography variant="h4" mb={2}>
                            {children}
                        </Typography>
                    ),
                    [BLOCKS.HEADING_5]: (_node, children) => (
                        <Typography variant="h5" mb={2}>
                            {children}
                        </Typography>
                    ),
                    [BLOCKS.HEADING_6]: (_node, children) => (
                        <Typography variant="h6" mb={2}>
                            {children}
                        </Typography>
                    ),
                    [BLOCKS.PARAGRAPH]: (_node, children) => (
                        <Typography variant="body1" mb={2}>
                            {children}
                        </Typography>
                    ),
                    [INLINES.HYPERLINK]: (node, children) => (
                        <Link
                            href={node.data.uri}
                            target={
                                node.data.uri.startsWith('http')
                                    ? '_blank'
                                    : '_self'
                            }
                        >
                            {children}
                        </Link>
                    ),
                    [BLOCKS.HR]: () => <Divider sx={{ my: 4 }} />,
                    [BLOCKS.EMBEDDED_ASSET]: (node) => {
                        const reference = references.find(
                            (ref) => ref.id === node.data.target.sys.id
                        );
                        if (!reference) {
                            return null;
                        }
                        return (
                            <img
                                src={reference.url}
                                alt={reference?.description}
                                style={{
                                    display: 'block',
                                    maxWidth: '100%',
                                    marginLeft: 'auto',
                                    marginRight: 'auto',
                                    marginBottom: '2rem',
                                }}
                            />
                        );
                    },
                },
            })}
        </>
    );
};
