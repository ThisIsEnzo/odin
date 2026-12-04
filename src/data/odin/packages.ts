import type {Package} from "@/types/domain";

/**
 * Fixed package offers. Component counts and durations are part of the offer:
 * they are validated server-side and cannot be changed in the request form.
 * price.amount is the package subtotal before its configured package discount.
 */
export const packages: Package[] = [
  {
    id:"all-inclusive", slug:"all-inclusive", translationNamespace:"packages.allInclusive",
    includedExperienceIds:["horse-riding","atv","sauna"], includesRestaurant:true,
    components:[
      {activityId:"horse-riding",guestCount:1,durationMinutes:30},
      {activityId:"atv",guestCount:1,unitCount:1,durationMinutes:30},
      {activityId:"sauna",guestCount:1,durationMinutes:60},
    ],
    pricingMode:"fixed", discountPercent:10, discountStacking:"EXCLUSIVE", estimateBasis:"package",
    price:{amount:2200,currency:"THB",unit:"activity"}, mock:{isMock:false},
  },
  {
    id:"adventure-day", slug:"adventure-day", translationNamespace:"packages.adventureDay",
    includedExperienceIds:["atv","horse-riding"], includesRestaurant:false,
    components:[
      {activityId:"atv",guestCount:1,unitCount:1,durationMinutes:30},
      {activityId:"horse-riding",guestCount:1,durationMinutes:30},
    ],
    pricingMode:"fixed", discountPercent:10, discountStacking:"EXCLUSIVE", estimateBasis:"package",
    price:{amount:1400,currency:"THB",unit:"activity"}, mock:{isMock:false},
  },
  {
    id:"couple-escape", slug:"couple-escape", translationNamespace:"packages.coupleEscape",
    includedExperienceIds:["horse-riding","sauna"], includesRestaurant:true,
    components:[
      {activityId:"horse-riding",guestCount:2,durationMinutes:30},
      {activityId:"sauna",guestCount:2,durationMinutes:60},
    ],
    pricingMode:"fixed", discountPercent:15, discountStacking:"EXCLUSIVE", estimateBasis:"package",
    price:{amount:3200,currency:"THB",unit:"couple"}, mock:{isMock:false},
  },
];
