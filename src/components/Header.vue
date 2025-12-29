<template>
    <header class="header">
        <nav class="container">
            <img src="@/assets/img/logo.png" alt="" @click="$router.push('/');">
            <router-link to="/">Home</router-link>

            <router-link :to="{ name: 'Product', params: { type: 'medical-simulators' } }">
                Medical Simulators
            </router-link>

            <router-link :to="{ name: 'Product', params: { type: 'health-education' } }">
                Health Education
            </router-link>

            <router-link :to="{ name: 'Product', params: { type: 'elevate-healthcare' } }">
                Elevate Healthcare
            </router-link>

            <router-link :to="{ name: 'Product', params: { type: 'anatomy-models' } }">
                Anatomy Models
            </router-link>

            <router-link :to="{ name: 'Product', params: { type: 'somso-models' } }">
                Somso Models
            </router-link>
        </nav>
    </header>
</template>

<script setup>
const $router = useRouter();
</script>

<style scoped lang="scss">
.header {
    background: #3668cb;

    nav {
        display: flex;
        align-items: center;
        padding: 10px 0;

        img {
            width: 180px;
        }

        a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 14%;
            color: white;
            text-decoration: none;
            font-weight: bold;
        }

        a.router-link-exact-active {
            text-decoration: underline;
        }
    }
}
</style>