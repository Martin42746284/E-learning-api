### 4. Créer la base de données PostgreSQL

```bash
psql -h localhost -U postgres -c "CREATE DATABASE elearningdb;"
```

### 5. Exécuter les scripts SQL d'initialisation

```bash
# Exécuter le schéma initial
psql -h localhost -U postgres -d elearningdb -f database/schema.sql

# Exécuter les migrations (ajout des colonnes manquantes)
psql -h localhost -U postgres -d elearningdb -f database/migration_01_add_missing_columns.sql

# Exécuter les données de test (optionnel)
psql -h localhost -U postgres -d elearningdb -f database/seeds.sql