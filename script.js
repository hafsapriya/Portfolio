 // Configure Tailwind to use a custom pastel color palette
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'pastel-pink': '#F9C9D7',
                        'pastel-purple': '#D0C3E5',
                        'light-pink': '#FFD1E3',
                        'light-purple': '#E6E1F5',
                        'dark-text': '#4A2A54',
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        // You can add a more decorative font here if you like
                        // heading: ['Pacifico', 'cursive'],
                    },
                }
            }
        }