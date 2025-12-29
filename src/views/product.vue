<template>
    <div class="product container">
        <el-breadcrumb :separator-icon="ArrowRight">
            <el-breadcrumb-item :to="{ path: '/' }">Home</el-breadcrumb-item>
            <el-breadcrumb-item style="text-transform: capitalize;">{{ routeType }}</el-breadcrumb-item>
        </el-breadcrumb>
        <!-- 列表 -->
        <div class="list" v-if="pagedList.length">
            <div class="product-item" v-for="item, index in pagedList" :key="index">
                <img :src="item.img" alt="">
                <div class="line"></div>
                <h4>By&nbsp;&nbsp;<span>{{ item.by }}</span></h4>
                <h2>{{ item.name }}</h2>
                <p>Item #<span>{{ item.number }}</span></p>
                <p class="desc">{{ item.desc }}</p>
            </div>
        </div>
        <el-empty v-else description="暂无数据" />
        <!-- 分页器 -->
        <el-pagination layout="total, prev, pager, next" :current-page="currentPage" :page-size="pageSize"
            :total="total" @current-change="handlePageChange" />
    </div>
</template>

<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { products } from "@/assets/products.js";

const $route = useRoute()
const pageData = reactive({
    productList: products[$route.params.type] || [],//数据列表
    currentPage: 1,//当前页码
    total: products[$route.params.type].length,//数据总数
    pageSize: 8,//每页显示数量
    routeType: $route.params.type
})
const { productList, currentPage, total, pageSize, routeType } = toRefs(pageData)

// 监听路由参数变化
watch(
    () => $route.params.type,
    (newType) => {
        pageData.currentPage = 1
        pageData.routeType = newType
        // 这里可以重新请求接口或更新页面数据
        pageData.productList = products[newType] || [];
        pageData.total = products[newType].length;
    }
)

// 当前页显示的数据
const pagedList = computed(() => {
    const start = (pageData.currentPage - 1) * pageData.pageSize;
    const end = start + pageData.pageSize;
    return pageData.productList.slice(start, end);
});

const handlePageChange = (val) => {
    pageData.currentPage = val;
}
</script>

<style scoped lang="scss">
.product {
    min-height: calc(100vh - 297px);

    .el-breadcrumb {
        padding: 16px 0;
    }

    .el-pagination {
        justify-content: center;
        padding: 40px 0 20px;
    }

    .list {
        display: flex;
        flex-wrap: wrap;

        .product-item {
            display: flex;
            flex-direction: column;
            color: #333;
            background-color: #fff;
            border-radius: 25px;
            width: 24%;
            margin: 5px;
            padding: 10px 10px;

            img {
                align-self: center;
                width: 230px;
                padding: 10px;
                border-radius: 25px;
            }

            .line {
                padding: 0 5px;
                border-bottom: 1px solid #eee;
                width: 100%;
            }

            h4 {
                padding: 10px 34px 0;
                font-weight: 600;

                span {
                    font-weight: 600;
                    font-style: italic;
                }
            }

            h2 {
                padding: 10px 34px 0;
                font-weight: 600;
                font-size: 18px;
            }

            p {
                padding: 0 34px;

                span {
                    font-weight: bold;
                }
            }

            .desc {
                margin: 20px 0 0;
                height: 330px;
                white-space: pre-line;
            }
        }

        .product-item:hover {
            box-shadow: 0 0 20px #ccc;
        }
    }
}
</style>