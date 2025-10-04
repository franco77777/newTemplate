import * as yup from 'yup'

const schema = yup.object({
 
  VITE_SERVER_URL: yup.string().required(),
  
})

type Env = yup.InferType<typeof schema>

let ENV: Env = {} as Env

try {
  ENV = schema.validateSync(import.meta.env)
} catch (error) {
  console.error('Error validating environment variables:', error)
  alert(`Error validating environment variables:\n${error}`)
}

const PARSED_ENV = {
  
  SERVER_URL: new URL(ENV.VITE_SERVER_URL),
  // MORALIS
  
}

export { PARSED_ENV as ENV }
