# Student Dashboard

A simple student dashboard application built with Next.js.

## How to Run This Project

### Step 1: Install Dependencies

First, install all the required packages by running:

```bash
npm install
```

This command downloads and sets up everything your project needs to run.

### Step 2: Set Up Environment Variables

Create a `.env.local` file in the root of the project (same folder as `package.json`).

Add the following lines to your `.env.local` file:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Important:** Replace `your_supabase_project_url` and `your_supabase_anon_key` with your actual Supabase credentials.

To get these values:
1. Go to your Supabase project
2. Copy your project URL and paste it in place of `your_supabase_project_url`
3. Copy your anonymous key and paste it in place of `your_supabase_anon_key`

### Step 3: Start the Development Server

Run the following command to start the application:

```bash
npm run dev
```

The application will start running. Open your browser and go to:

```
http://localhost:3000
```

You should now see your student dashboard!

## Troubleshooting

- If you get an error about missing dependencies, try running `npm install` again
- If the page doesn't load, check that your `.env.local` file has the correct Supabase credentials
- Make sure you named the file `.env.local` (not `.env` or something else)
