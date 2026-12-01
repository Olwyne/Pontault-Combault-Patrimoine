import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'dev-dist/**'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      'no-mixed-spaces-and-tabs': 'warn',
      'no-unused-vars': 'warn',
      'vue/no-unused-components': 'warn',
      // page components are resolved by name at runtime (App.vue <component :is>), renaming them changes behaviour
      'vue/multi-word-component-names': 'off',
    },
  },
]
