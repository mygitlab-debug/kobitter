<template>
    <div class="home">
        <div class="banner">
            <el-carousel :interval="3000" height="600px" arrow="never" motion-blur class="container">
                <el-carousel-item v-for="(img, index) in images" :key="index">
                    <img :src="img.src" alt="" style="width: 100%; height: 100%; object-fit: cover;" />
                </el-carousel-item>
            </el-carousel>
        </div>
        <div class="brand container">
            <BrandMarqueeGSAP></BrandMarqueeGSAP>
        </div>
        <div class="about container">
            <div class="left">
                <img src="@/assets/img/logo.png" alt="">
                is your <span>#1 Source</span> for Medical Simulators, Anatomical Models, Health Education items and
                much
                more.
            </div>
            <div class="right">
                We offer the highest quality products at competitive
                prices and we are proud to offer the best customer support
                to health care professionals and students in any area.
                If you have any questions, get in touch!
            </div>
        </div>
        <div class="best container">
            <div class="title">Best Sellers</div>
            <div class="content">
                <div class="good" v-for="goods, index in bestSellersList" :key="index">
                    <img :src="goods.img" alt="">
                    <div class="line"></div>
                    <h2>{{ goods.name }}</h2>
                    <p>Item #<span>{{ goods.number }}</span></p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import img01 from '@/assets/img/01.png'
import img02 from '@/assets/img/02.png'
import img03 from '@/assets/img/03.png'
import img04 from '@/assets/img/04.png'

import goods01 from '@/assets/img/goods/goods1.jpg'
import goods02 from '@/assets/img/goods/goods2.jpg'
import goods03 from '@/assets/img/goods/goods3.jpg'
import goods04 from '@/assets/img/goods/goods4.jpg'
const pageData = reactive({
    images: [
        { src: img01 },
        { src: img02 },
        { src: img03 },
        { src: img04 }
    ],
    bestSellersList: [
        { img: goods01, name: 'Tension Pneumothorax Simulator', number: '150-1800' },
        { img: goods02, name: 'Airway Larry Adult Airway Management Trainer with Stand', number: 'LF03699' },
        { img: goods03, name: '1-Year-Old Pediatric Airway Trainer, Medium', number: 'S312.M' },
        { img: goods04, name: 'Hemorrhage Control Arm Trainer, Light', number: 'P102' }
    ]
})
const { images, bestSellersList } = toRefs(pageData)
</script>

<style scoped lang="scss">
.home {
    .banner {
        background: #FFF;
        padding: 30px 0;

        .el-carousel {
            border-radius: 20px;
            border: 1px solid #FFF;
            padding: 5px;

            img {
                border-radius: 12px;
            }
        }

        .el-carousel:hover {
            border: 1px solid #2357bc;
            box-shadow: 0px 3px 10px -5px #000;
        }
    }

    .brand {
        margin: 40px auto 10px;
    }

    .about {
        display: flex;
        background-color: #FFF;
        border-radius: 25px;

        .left {
            padding: 3rem;
            font-size: 22px;
            font-weight: bold;
            flex: 0 0 50%;

            img {
                height: 60px;
                vertical-align: middle;
            }

            span {
                font-size: 115%;
                white-space: nowrap;
                position: relative;
                font-weight: bold;
            }

            span:after {
                content: "";
                background-color: #3668cb;
                position: absolute;
                border-radius: 30% 100% 0% 0%;
                width: 110%;
                height: 6px;
                bottom: -5px;
                left: -6px;
                transform: rotate(-2deg);
            }
        }

        .right {
            flex: 0 0 50%;
            font-size: 16px;
            line-height: 30px;
            padding: 3rem;
            font-weight: 600;
            border-left: 1px solid #DDD;
        }
    }

    .best {
        .title {
            font-size: 34px;
            letter-spacing: -1px;
            line-height: 40px;
            margin: 80px 0 30px;
            font-weight: 400;
        }

        .content {
            display: flex;
            padding-bottom: 60px;

            .good {
                display: flex;
                flex-direction: column;
                color: #333;
                background-color: #fff;
                border-radius: 25px;
                width: 24%;
                margin: 0 5px 5px 0;
                padding: 10px 10px;

                img {
                    align-self: center;
                    width: 230px;
                }

                .line {
                    padding: 0 5px;
                    border-bottom: 1px solid #eee;
                    width: 100%;
                }

                h2 {
                    padding: 10px 34px 0;
                    font-weight: 600;
                    font-size: 18px;
                    text-align: left;
                }

                p {
                    padding: 0 34px;

                    span {
                        font-weight: bold;
                    }
                }
            }

            .good:hover {
                box-shadow: 0 0 20px #ccc;
            }
        }
    }
}
</style>