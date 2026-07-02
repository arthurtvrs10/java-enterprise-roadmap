start:
	docker compose up -d

stop:
	docker compose down

logs:
	docker compose logs -f

reset:
	docker compose down -v
	docker compose up -d

frontend:
	cd apps/web-admin && npm install && npm run dev

site:
	cd apps/roadmap-site && npm install && npm run dev

site-build:
	cd apps/roadmap-site && npm install && npm run build
