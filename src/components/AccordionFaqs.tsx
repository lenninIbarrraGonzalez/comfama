import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Typography,
} from '@comfama/comfama-ui';
import React from 'react';
import { FaPlus } from 'react-icons/fa';

export interface AccordionFaqsProps {
    title: string;
    content: React.ReactNode;
}
const AccordionFaqs = ({ title, content }: AccordionFaqsProps) => {
    return (
        <Accordion>
            <AccordionSummary expandIcon={<FaPlus />} sx={{ px: 4, py: 1.5 }}>
                <Typography fontWeight="bold" component="h3">
                    {title}
                </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 4, py: 1.5 }}>
                {content}
            </AccordionDetails>
        </Accordion>
    );
};

export default AccordionFaqs;
