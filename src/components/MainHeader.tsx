import { Box, Header, Link, Typography } from '@comfama/comfama-ui';
import React from 'react';

const MainHeader = () => {
    return (
        <Header
            mainMenu={{
                others: [
                    <Link
                        key="0"
                        href="/nosotros"
                        sx={{
                            display: 'block',
                            marginBottom: '1.71429rem',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography marginBottom="0.725rem" variant="subtitle2">
                            Nosotros
                        </Typography>
                    </Link>,
                    <Link
                        key="1"
                        href="/ssr-page"
                        sx={{
                            display: 'block',
                            marginBottom: '1.71429rem',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography marginBottom="0.725rem" variant="subtitle2">
                            Página SSR
                        </Typography>
                    </Link>,
                    <Link
                        key="2"
                        href="/preguntas-frecuentes"
                        sx={{
                            display: 'block',
                            marginBottom: '1.71429rem',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography marginBottom="0.725rem" variant="subtitle2">
                            Preguntas Frecuentes 12
                        </Typography>
                    </Link>,
                    <Link
                        key="3"
                        href="/"
                        sx={{
                            display: 'block',
                            marginBottom: '1.71429rem',
                            width: 'fit-content',
                        }}
                        underline="none"
                    >
                        <Typography marginBottom="0.725rem" variant="subtitle2">
                            Inicio
                        </Typography>
                    </Link>,
                    <Box key="3" marginBottom="1rem">
                        <Link href="">
                            <img
                                alt="Facebook"
                                src="data:image/png;base64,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"
                                style={{
                                    height: '2.5rem',
                                    marginRight: '0.5rem',
                                }}
                            />
                        </Link>
                        <Link href="">
                            <img
                                alt="Twitter"
                                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABbCAYAAADz9JKnAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAA4sSURBVHhe7Z0JtE1lFIC3KyHKEA1UxlQoqUxRZomimUhRNC7z0KDBULQytBrIUKQ0z8sypazSaGhAWo1kpsyKEsm3nf8697rnDu/+57z7vPet9ZZzzrPevXefffa/x//m++eff/ZLBrN//37Zt2+f5MuXT3/++++/8DG/g1AopOeZTEYJeuvWrTJ//nzZuHGjHi9ZskRWrVolO3bs0N/v3btXBQ1HHXWUCjh//vxSvHhxqVq1qpx++uly3HHHSYUKFaROnTr6+0whWwW9bds2+fjjj+W7776TefPmqYBtwQ2oVKmSNGzYUM4991y58MILs1XrAxf0gdeTWbNmycyZM2XBggVhDfUCzeWncOHCUqBAAdVSTAY/f/31l2r5nj17wmbEi2OOOUZat24tl1xyiZx33nmBa3tggl6+fLlMnjxZPvjgA9m9e7dzNZITTzxRNfDkk0/WY0xB+fLlVcDx+PPPP+XHH3+UFStWqMlZtmyZLFy4UG9ELMqUKSNXXXWVdOjQQW9AEPguaMzCs88+qyYiWuvQUrTsjDPOkGbNmkmJEiWc39jh559/lk8//VS++OILFXz06xcqVEiuv/566dKli9p2P/FN0GjwqFGj5LPPPnOuHIRH9uKLL5ZLL71UH+OgYD145513ZNq0afre3BQsWFBuuOEG6dq1q958P7AuaMzCuHHj5KWXXlL7aeDDoD033nijlCxZ0rkaPGj10qVLZeLEiartbi0//vjj5d5779WnyzZWBc0bHzJkiPz+++/OlYOLEMJFyMWKFXOuZgY//PCDmrUPP/wwQuB169aVhx56SNcKW1gRNG9y9OjR8uKLLzpXDvzhA67UZZddJn379lU/N5NZvHixPPLII/LTTz85V0SKFi2qpg9/3AZpC3rdunVy99136+NoOOuss/Qa/mtOAWV57bXX5KmnnorwVm666Sbp1atX2j54WoLGo7jtttsi3linTp1Ui3MqmL3+/furlhvOP/98efrpp9NaKLMsaPzh+++/X/7++289x/4+/PDDctFFF+l5TobcCpr9/PPPO1dEo8wxY8bISSed5FxJjSwJ+t1339VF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"
                                style={{
                                    height: '2.5rem',
                                    marginRight: '0.5rem',
                                }}
                            />
                        </Link>
                        <Link href="">
                            <img
                                alt="Instagram"
                                src="https://qa.comfama.com/sites/comfama-ui/assets/instagram-1N02mbGb.png"
                                style={{
                                    height: '2.5rem',
                                    marginRight: '0.5rem',
                                }}
                            />
                        </Link>
                        <Link href="">
                            <img
                                alt="Linkedin"
                                src="data:image/png;base64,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"
                                style={{
                                    height: '2.5rem',
                                    marginRight: '0.5rem',
                                }}
                            />
                        </Link>
                        <Link href="">
                            <img
                                alt="Youtube"
                                src="data:image/png;base64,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"
                                style={{
                                    height: '2.5rem',
                                    marginRight: '0.5rem',
                                }}
                            />
                        </Link>
                    </Box>,
                ],
                tabs: [
                    {
                        items: [
                            <Link
                                key="0"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Todo sobre Salud y cuidado
                                </Typography>
                            </Link>,
                            <Link
                                key="1"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Vacunación
                                </Typography>
                            </Link>,
                            <Link
                                key="2"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    CIS Comfama
                                </Typography>
                            </Link>,
                            <Link
                                key="3"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Cuidado y prevención
                                </Typography>
                            </Link>,
                            <Link
                                key="4"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Hábitos y buen vivir
                                </Typography>
                            </Link>,
                            <Link
                                key="5"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Peso saludable
                                </Typography>
                            </Link>,
                            <Link
                                key="6"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Salud mental
                                </Typography>
                            </Link>,
                            <Link
                                key="7"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Centros de acondicionamiento
                                </Typography>
                            </Link>,
                            <Link
                                key="8"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Red de amor, cuidado y salud mental
                                </Typography>
                            </Link>,
                        ],
                        title: 'Salud y cuidado',
                    },
                    {
                        items: [
                            <Link
                                key="3"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Cuidado y prevención
                                </Typography>
                            </Link>,
                            <Link
                                key="4"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Hábitos y buen vivir
                                </Typography>
                            </Link>,
                            <Link
                                key="5"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Peso saludable
                                </Typography>
                            </Link>,
                            <Link
                                key="6"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Salud mental
                                </Typography>
                            </Link>,
                            <Link
                                key="7"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Centros de acondicionamiento
                                </Typography>
                            </Link>,
                            <Link
                                key="8"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Red de amor, cuidado y salud mental
                                </Typography>
                            </Link>,
                        ],
                        title: 'Cultura y ocio',
                    },
                    {
                        items: [
                            <Link
                                key="0"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Todo sobre Salud y cuidado
                                </Typography>
                            </Link>,
                            <Link
                                key="8"
                                href="#"
                                sx={{
                                    display: 'block',
                                    marginBottom: '1.71429rem',
                                    width: 'fit-content',
                                }}
                                underline="none"
                            >
                                <Typography
                                    marginBottom="0.725rem"
                                    variant="subtitle2"
                                >
                                    Red de amor, cuidado y salud mental
                                </Typography>
                            </Link>,
                        ],
                        title: 'Finanzas',
                    },
                ],
            }}
        />
    );
};

export default MainHeader;
