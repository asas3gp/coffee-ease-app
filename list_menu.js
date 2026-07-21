/**
 * menu.js - Data Menu & Logika Cart
 */
const menuData = [
    {
        nama: "Americano",
        desc: "Bold & Classic",
        harga: 25000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAiIzNXKkkS4RTw_TGMiuLawCCu0CJdxyxLtsErodou6KLXMfCkTDbu1yejNnJMoYvcTJNMhPqIgxzpNlnrgEwjhskJ4VSkX34HuFdDHk-opf4rhRwPQEE5CZfxrJLf1_K9knPBuAd2jwEIT-gxUxdSqvHMiNE29IO-GNsdYzSwEtwluAWFyPCcUQCeDueaoKsFHmciGcwIJWpBBVbFAbyKQptvVeCxJ4l2ve3PJdJbybGgwjSBcaWtg",
        isBestSeller: true
    },
    {
        nama: "Cafe Latte",
        desc: "Smooth & Silky",
        harga: 32000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZVEY8AWAj3ID5gl4bzCO5MdlApeAR_ROteMfnlXHDpQtGWd88z24TPDgLyHNr_ZavLUSecxz7rvhRQHRtjUFa80-LAgvTP50th5TpjjKRoVDHrn3d3zbyy-MZVT2MHJmt9HV5LXGQtCEYo3V6_0M1x07cpQJbKw2KLat3tUTLLTyB_YiceOP_MBQNqSTn1jUN_e0c-PMvXJh4wrIm_0ON33LhqyyUSEe_PHGphTfZs1sfhX7vk_aocA"
    },

    {
        nama: "Cappuccino",
        desc: "Frothy Delight",
        harga: 35000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDiwmIbmDrQGx-EO2HOCd8gYN8xy0OXoNzyJJuHeVYsWrCg5R2kSfNJuXIylsn0S5pbfgBfMHZ0KyO_PdEjBwCm8dR9ljrBbTMluJUjCG6ihq1DitP_gp5j1cJQAqyjn2RZr5xuTDH2SAV5DqvjUCRxLb7UULANLaGXF_CTZuyqAgwRUfOgK-bsXX5nrptrQCvXGJYNY9VQtQhN3abGBe5LXC5EvHj521NbKFX_6zr-s7V0K4li_oLgQ"
    },
    {
        nama: "Mocha",
        desc: "Rich & Choco",
        harga: 38000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFRvaOiuMPtKyBpclOxeTLrogyNecJdJ8dfz0oHdNDxIe_B1Bhv-gDgOzlSoklCPd-5HHzQfA-YSH5l0rsh_QbjBdgf9_GBF0J_hZYM-JFNDmLqbjDkp0RcVUwOhF_l4riezDJGHGtncTjsMrpWgkX3dUpiA1IrtlITW3PV6bBpoaBH-F3vLF863zAfnA8sHQVIQjxdjScUGxZWS_YGgcxrjXSA0xRegje1n-lY1g4zqI6gkurwB3agw"
    },
    {
        nama: "Almond Croissant",
        desc: "Freshly Baked",
        harga: 25000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGJB0vT0MgqBW10TniWib1C498hVTn9AUfk7M-XM00Kdcj7BxsT1u62ZC54K4BMDd5dP08G8aNQ8ceOR9QE_FOQ8M4VlF3paKExeWoRsnXTU7SVFFx4px169POxItt8oxTT0feJHYHalLAH0SLvwX2phCLb78b17xfufESK3NL9SZNi1o9VZ9N-RTTjpP4t-6DC3rcAujSLMarUp_z4c4k9EC3vELOFs8Z-AkVYMssNs6cDE3-QmdItw"
    },
    {
        nama: "Matcha Latte",
        desc: "Earthy & Sweet",
        harga: 35000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkRoKFOB63-1HswCZs43D1lwtKUmORE4bRmDXqDdCCSjG69dUv-adBX3hMyvN-JqYZRrbJxb59_K2jRH817epNfw2GzgTC1NygUzcjXAmEmHyc3Aooe92Pml3TIobd_G_jcOqbmGnSrLQEKtjMpUVahwpCIkYPYtoFlm7NjH1TKKMp32VcHagcz88QACQZB66igm4JlObV6KSfDQyn_E1NDVB5f05ArM90S0Xt2DS0KZi7GEQdbpRsoA"
    },
    {
        nama: "Caramel Macchiato",
        desc: "Sweet & Buttery",
        harga: 38000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-150nJhqC9erKkOQ4M6aHO_ctiCnjNjNw7FOaRMOeQ7Ii6CQ0sMpaUqcGm443PWqWpJHsTb5kQWklam0ec-vyyQWW5M98913PO631sQdgYirBNDzcB-nROkMFEkh_a6sfpBRIxDHTBqrwblNcdrQOILi9IoV2cELrvlpPVPCOVN-D3YHjE2IdF3_iyLWoYRcS0CAy8_zOIo1SbNJ3vOpUV-BzZ8TqIG5Ps-UXJJROOF9AKqxOsY6UbQ"
    },
    {
        nama: "Flat White",
        desc: "Velvety Microfoam",
        harga: 30000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAiIzNXKkkS4RTw_TGMiuLawCCu0CJdxyxLtsErodou6KLXMfCkTDbu1yejNnJMoYvcTJNMhPqIgxzpNlnrgEwjhskJ4VSkX34HuFdDHk-opf4rhRwPQEE5CZfxrJLf1_K9knPBuAd2jwEIT-gxUxdSqvHMiNE29IO-GNsdYzSwEtwluAWFyPCcUQCeDueaoKsFHmciGcwIJWpBBVbFAbyKQptvVeCxJ4l2ve3PJdJbybGgwjSBcaWtg"
    },
    {
        nama: "Iced Lemon Tea",
        desc: "Refreshing Citrus",
        harga: 22000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNoMzlyorE90ii2T08TCKhAk9ssA44HA7CICmXtdXmw1DZCMT3JQ2qlH36kJTL7S8x0p5gIFFlGKAqH2EwYOAZ3jl_kVsnxkhUAXmuHM5wiyWNEoXrkVdLTfUD-jefAHFIvvPX2B9wjur2M_-JKN5f29T2Abk3bOQL9zeziv1d5zk4wFsT1X5GbfpPamd-n3S4Kcfieu99t3cfW8HQ5kGDcq3Ibs-JupIc5dNTBmk6ea13zJhy9SN9yw"
    },
    {
        nama: "Chocolate Danish",
        desc: "Buttery & Choco",
        harga: 28000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGJB0vT0MgqBW10TniWib1C498hVTn9AUfk7M-XM00Kdcj7BxsT1u62ZC54K4BMDd5dP08G8aNQ8ceOR9QE_FOQ8M4VlF3paKExeWoRsnXTU7SVFFx4px169POxItt8oxTT0feJHYHalLAH0SLvwX2phCLb78b17xfufESK3NL9SZNi1o9VZ9N-RTTjpP4t-6DC3rcAujSLMarUp_z4c4k9EC3vELOFs8Z-AkVYMssNs6cDE3-QmdItw"
    },
    {
        nama: "Espresso Doppio",
        desc: "Intense Strength",
        harga: 20000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZVEY8AWAj3ID5gl4bzCO5MdlApeAR_ROteMfnlXHDpQtGWd88z24TPDgLyHNr_ZavLUSecxz7rvhRQHRtjUFa80-LAgvTP50th5TpjjKRoVDHrn3d3zbyy-MZVT2MHJmt9HV5LXGQtCEYo3V6_0M1x07cpQJbKw2KLat3tUTLLTyB_YiceOP_MBQNqSTn1jUN_e0c-PMvXJh4wrIm_0ON33LhqyyUSEe_PHGphTfZs1sfhX7vk_aocA"
    },
    {
        nama: "Butter Croissant",
        desc: "Classic Flaky",
        harga: 20000,
        img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGJB0vT0MgqBW10TniWib1C498hVTn9AUfk7M-XM00Kdcj7BxsT1u62ZC54K4BMDd5dP08G8aNQ8ceOR9QE_FOQ8M4VlF3paKExeWoRsnXTU7SVFFx4px169POxItt8oxTT0feJHYHalLAH0SLvwX2phCLb78b17xfufESK3NL9SZNi1o9VZ9N-RTTjpP4t-6DC3rcAujSLMarUp_z4c4k9EC3vELOFs8Z-AkVYMssNs6cDE3-QmdItw"
    }

];

