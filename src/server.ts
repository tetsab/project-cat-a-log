import createApp from './app';

const app = createApp();
const env = process.env;

app.listen(env.PORT, () => {
    console.log(`Server running at port http://localhost:${env.PORT}`);
})