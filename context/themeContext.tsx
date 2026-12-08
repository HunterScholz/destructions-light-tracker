'use client'

import { ReactNode } from 'react'
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material'
import { bookinsanity, zatanna, nodesto } from '../fonts';

export function ThemeContextProvider(props: { children: ReactNode }) {

    const theme = createTheme({
        typography: {
            // Default font throughout the application
            fontFamily: bookinsanity.style.fontFamily,

            // Headings
            h1: {fontFamily: nodesto.style.fontFamily,},
            h2: {fontFamily: nodesto.style.fontFamily,},
            h3: {fontFamily: nodesto.style.fontFamily,},
            h4: {fontFamily: nodesto.style.fontFamily,},

            // Other typography
            body1: {fontFamily: bookinsanity.style.fontFamily, fontSize: '1.5rem',},
            body2: {fontFamily: bookinsanity.style.fontFamily,},
            button: {fontFamily: zatanna.style.fontFamily, fontSize: '1.5rem',},

            // Custom Typography
            // Add these to types/mui.d.ts
            quoteText: {
                fontFamily: zatanna.style.fontFamily,
                fontSize: '1.5rem',
            },

        },
        palette: {
            primary: {
                light: '#757ce8',
                main: '#3f50b5',
                dark: '#002884',
                contrastText: '#fff',
            },
            secondary: {
                light: '#ff7961',
                main: '#f44336',
                dark: '#ba000d',
                contrastText: '#000',
            },
        }
    });

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {props.children}
        </ThemeProvider>
    )
}
