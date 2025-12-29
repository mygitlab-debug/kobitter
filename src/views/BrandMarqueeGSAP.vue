<template>
    <section class="brand-section">
        <h2 class="title">
            Shop the Best Brands. All in One Place.
        </h2>

        <div class="marquee" @mouseenter="pause" @mouseleave="resume" ref="marquee">
            <div class="mask">
                <div class="track" ref="track">
                    <div v-for="(item, i) in brands" :key="'a' + i" class="brand-item">
                        <img :src="item" />
                    </div>
                    <div v-for="(item, i) in brands" :key="'b' + i" class="brand-item">
                        <img :src="item" />
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { gsap } from 'gsap'

import b0 from '@/assets/img/logos/logo-panckoo.png'
import b1 from '@/assets/img/logos/logos-01.png'
import b2 from '@/assets/img/logos/logos-02.png'
import b3 from '@/assets/img/logos/logos-03.png'
import b4 from '@/assets/img/logos/logos-04.png'
import b7 from '@/assets/img/logos/logos-07.png'
import b8 from '@/assets/img/logos/logos-08.png'
import b9 from '@/assets/img/logos/logos-09.png'
import b10 from '@/assets/img/logos/logos-10.png'
import b11 from '@/assets/img/logos/logos-11.png'
import b13 from '@/assets/img/logos/logos-13.png'
import b14 from '@/assets/img/logos/logos-14.png'
import b15 from '@/assets/img/logos/logos-15.png'
import b16 from '@/assets/img/logos/logos-16.png'
import b18 from '@/assets/img/logos/logos-18.png'
import b19 from '@/assets/img/logos/logos-19.png'
import b21 from '@/assets/img/logos/logos-21.png'
import b22 from '@/assets/img/logos/logos-22.png'
import b24 from '@/assets/img/logos/logos-24.png'
import b25 from '@/assets/img/logos/logos-25.png'
import b26 from '@/assets/img/logos/logos-26.png'
import b27 from '@/assets/img/logos/logos-27.png'
import b29 from '@/assets/img/logos/logos-29.png'
import b30 from '@/assets/img/logos/logos-30.png'
import b31 from '@/assets/img/logos/logos-31.png'
import b32 from '@/assets/img/logos/logos-32.png'
import b33 from '@/assets/img/logos/logos-33.png'
import b34 from '@/assets/img/logos/logos-34.png'
import b35 from '@/assets/img/logos/logos-35.png'
import b36 from '@/assets/img/logos/logos-36.png'
import b37 from '@/assets/img/logos/logos-37.png'
import b38 from '@/assets/img/logos/logos-38.png'
import b39 from '@/assets/img/logos/logos-39.png'
import b42 from '@/assets/img/logos/logos-42.png'
import b45 from '@/assets/img/logos/logos-45.png'
import b46 from '@/assets/img/logos/logos-46.png'
import b47 from '@/assets/img/logos/logos-47.png'
import b48 from '@/assets/img/logos/logos-48.png'
import b49 from '@/assets/img/logos/logos-49.png'

const brands = [b0, b1, b2, b3, b4, b7, b8, b0, b9, b10, b11, b13, b14, b15, b16, b18, b0, b19, b21, b22, b24, b25, b26, b27, b0, b29, b30, b31, b32, b33, b34, b35, b36, b37, b38, b0, b39, b42, b45, b46, b47, b48, b49]
const track = ref(null)
let animation = null

const pause = () => animation?.pause()
const resume = () => animation?.resume()

onMounted(() => {
    const trackWidth = track.value.scrollWidth / 2 // 第一组宽度

    animation = gsap.to(track.value, {
        x: -trackWidth,
        duration: 100,
        ease: 'linear',
        repeat: -1
    })
})

onUnmounted(() => {
    animation?.kill()
})
</script>

<style scoped>
.title {
    text-align: center;
    font-size: 28px;
    font-weight: 600;
}

.marquee {
    overflow: hidden;
    width: 100%;
    position: relative;
}

.mask {
    overflow: hidden;
    position: relative;
    /* 左右渐隐遮罩 */
    mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%);
}

.track {
    display: flex;
    width: max-content;
    gap: clamp(28px, 4vw, 64px);
}

.brand-item {
    height: 150px;
    width: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.brand-item img {
    max-width: 100%;
    object-fit: contain;
}

/* 响应式 */
@media screen and (max-width: 768px) {
    .brand-item {
        width: 150px;
        height: 80px;
        margin-right: 16px;
    }

    .title {
        font-size: 28px;
    }
}
</style>
