// Each migration takes old data and returns new data
// Migrations run sequentially: v1→v2, v2→v3, etc.
const migrations = {
  // Example: when we add schemaVersion 2
  // 2: (data) => ({
  //   ...data,
  //   schemaVersion: 2,
  //   newField: 'defaultValue',
  // }),
}

export function runMigrations(data, targetVersion) {
  let current = { ...data }
  let version = current.schemaVersion || 1

  while (version < targetVersion) {
    const nextVersion = version + 1
    const migrate = migrations[nextVersion]
    if (migrate) {
      current = migrate(current)
    }
    current.schemaVersion = nextVersion
    version = nextVersion
  }

  return current
}
