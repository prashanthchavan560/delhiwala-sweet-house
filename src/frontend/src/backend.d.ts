import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MenuItem {
    name: string;
    pricePerKg: bigint;
}
export interface ShopInfo {
    hours: string;
    tagline: string;
    name: string;
    address: string;
    rating: number;
}
export interface backendInterface {
    getMenuItems(): Promise<Array<MenuItem>>;
    getShopInfo(): Promise<ShopInfo>;
}
