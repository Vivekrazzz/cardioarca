/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
        './src/**/*.{js,jsx,ts,tsx}', // Your app files
        './src/components/**/*.{ts,tsx}' // Shadcn components
    ],
    theme: {
        extend: {
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            fontFamily: {
                sans: ['Roboto', 'ui-sans-serif', 'system-ui']
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                primary: {
                    blue: {
                        50: '#E8EFF6', // lightest
                        100: '#B7CFE4', // medium
                        200: '#94B7D7',
                        300: '#6396C5',
                        400: '#4582B9',
                        500: '#1663A8',
                        600: '#145A99',
                        700: '#104677',
                        800: '#0C365C',
                        900: '#092A47'
                    }
                },
                secondary: {
                    red: {
                        50: '#F9EBEC',
                        100: '#EEC1C3',
                        200: '#E5A3A7',
                        300: '#D9787E',
                        400: '#D25E65',
                        500: '#C7363F',
                        600: '#B53139 ',
                        700: '#8D262D',
                        800: '#6D1E23',
                        900: '#54171A'
                    }
                },
                greys: {
                    50: '#FFFFFF',
                    100: '#FAFAFA',
                    200: '#F9FAFB',
                    300: '#D6D6D6',
                    400: '#B3B3B3',
                    500: '#8F8F8F',
                    600: '#6B6B6B',
                    700: '#474747',
                    800: '#242424',
                    900: '#000000 '
                },
                semantics: {
                    success: {
                        50: '#F0FDF9',
                        100: '#ECFDF5',
                        200: '#10B981',
                        300: '#047857'
                    }
                },
                warnings: {
                    50: '#FFFEF5',
                    100: '#FFFBEB',
                    500: '#F59E0B',
                    700: '#B45309'
                },
                errors: {
                    50: '#FEF7F7',
                    100: '#FEF2F2',
                    500: '#D32F2F',
                    700: '#991B1B'
                },
                info: {
                    50: '#F8FBFF',
                    100: '#EFF6FF',
                    500: '#3B82F6',
                    700: '#1E40AF'
                },
                Accent: {
                    50: '#1CA6A6',
                    100: '#6E4FC3',
                    500: '#D9A441'
                },

                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },

                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    1: 'hsl(var(--chart-1))',
                    2: 'hsl(var(--chart-2))',
                    3: 'hsl(var(--chart-3))',
                    4: 'hsl(var(--chart-4))',
                    5: 'hsl(var(--chart-5))'
                }
            }
        }
    },
    plugins: [require('tailwindcss-animate')]
}
