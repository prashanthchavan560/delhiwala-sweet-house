import { useQuery } from "@tanstack/react-query";
import type { MenuItem, ShopInfo } from "../backend.d";
import { useActor } from "./useActor";

export function useMenuItems() {
  const { actor, isFetching } = useActor();
  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMenuItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useShopInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ShopInfo>({
    queryKey: ["shopInfo"],
    queryFn: async () => {
      if (!actor) {
        return {
          name: "Delhiwala Sweet House",
          tagline: "A sweet tradition - very hygienic and purity",
          hours: "7:00 AM – 11:00 PM",
          address:
            "1-4-71/A, Captain Veera Raja Reddy Marg, Brindavan Colony, Habsiguda, Hyderabad, Telangana 500007",
          rating: 4.2,
        };
      }
      return actor.getShopInfo();
    },
    enabled: !!actor && !isFetching,
  });
}
