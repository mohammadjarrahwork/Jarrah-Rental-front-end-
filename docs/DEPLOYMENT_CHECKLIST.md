# Phase 2 deployment checklist

The repository contains the deployment workflows, but production hosting requires the group's account permissions and environment values.

## GitHub Pages frontend

1. Open the repository's **Settings → Pages** and select **GitHub Actions** as the source.
2. Add repository secrets or variables used by `.github/workflows/deploy-frontend.yml`:
   - `VITE_API_URL`: the deployed Render API URL followed by `/api`.
   - `VITE_BASE_PATH`: `/` for a custom domain, or `/<repository-name>/` for a project Pages URL.
3. Push to `main` or run the workflow manually.
4. Confirm the workflow build and deployment jobs succeed.
5. Open the generated Pages URL and verify navigation, car loading, login, signup, booking, and contact submission.

## Render backend

1. Create a hosted MySQL-compatible database. The Render web service itself does not create the MySQL database.
2. Create a Render Blueprint/web service from `render.yaml` with the repository root set to this project.
3. Set the service environment values:
   - `DB_HOST`
   - `DB_PORT`
   - `DB_NAME`
   - `DB_USER`
   - `DB_PASSWORD`
   - `JWT_SECRET`
   - `FRONTEND_URL` (the final GitHub Pages origin)
4. Run the schema and seed scripts once against the hosted database using `backend/schema.sql` and `backend/seed.sql`.
5. Create an administrator with `npm run db:create-admin` using temporary `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` environment values.
6. Verify `GET /api/health` returns a connected database status.
7. Verify customer and admin flows from the deployed frontend.

## Final submission checks

- Confirm the solo contribution statement names Mohammad Jarrah as the project contributor.
- Include the final GitHub repository URL, GitHub Pages URL, and Render URL in the submission.
- Re-capture the screenshots after live database/API verification if the displayed data differs from the included UI captures.
- Submit `docs/CSCI426_Project_Phase2_JARRAH_Rental_Report.pdf` with the repository link.
