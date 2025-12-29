<template>
    <footer class="footer">
        <div class="payment container">
            <p>We Accept The Following Payment Methods:</p>
            <div class="majorcc">
                <img src="@/assets/img/majorcc.png" alt="">
            </div>
        </div>
        <div class="copyright">
            <div class="copyr container">
                © 2025 Kobitter.com - All Rights Reserved
            </div>
            <div class="info container">
                <p>Suite 2601, 633 West Fifth Street Los Angeles CA 90071</p>
                <p>TEL: +1-213-2210339 • EMAIL: kobitter.simulation@gmail.com
                </p>
            </div>

        </div>
    </footer>
</template>

<script setup>
</script>

<style scoped lang="scss">
.footer {
    width: 100%;
    text-align: center;

    .payment {
        padding: 10px 0px 20px;

        p {
            color: #333;
            font-weight: 600;
        }
    }

    .copyright {
        font-size: 13px;
        padding-top: 17px;
        padding-bottom: 17px;
        background: #3668cb;
        width: 100%;
        color: #fff;

        .copyr {
            border-bottom: 1px dotted #a3abbb;
            padding-bottom: 15px;
            margin-bottom: 15px;
        }
    }
}
</style>