var vg_1 = "obesity_country_timeline.json";
var vg_2 = "population_diabetes_bygender.json";
var vg_3 = "sugar_from_food_intake_change_percent.json";
var vg_4 = "sugar_intake_age_compare.json"
var vg_5 = "proportion_of_sweet_drink.json"
var vg_6 = "heatmap_bmi_bevarage.json"
var vg_7 = "fat_proportion_by_area.json"
var vg_8 = "beverage_consumption_ranking.json"

// obesity_country_timeline
vegaEmbed("#linechart_1", vg_1).then(function(result) {
  console.log("Chart 1 loaded!");
}).catch(console.error);

// diabetes population bygender pyramid bar chart
vegaEmbed("#bar_1", vg_2).then(function(result) {
  console.log("Chart 2 loaded!");
}).catch(console.error);

// suger intake rate from each food in Austrlia
vegaEmbed("#bar_2", vg_3).then(function(result) {
  console.log("Chart 3 loaded!");
}).catch(console.error);

// sugar intake from sweetened beverages (gram) by age and sex
vegaEmbed("#bar_3", vg_4).then(function(result) {
  console.log("Chart 4 loaded!");
}).catch(console.error);

// % of sugar or intense sweetened for each beverage type
vegaEmbed("#bar_4", vg_5).then(function(result) {
  console.log("Chart 5 loaded!");
}).catch(console.error);

//beverage consumption by BMI
vegaEmbed("#heatmap", vg_6).then(function(result) {
  console.log("Chart 6 loaded!");
}).catch(console.error);

//% of obesity by each region in Australia
vegaEmbed("#plot", vg_7).then(function(result) {
  console.log("Chart 7 loaded!");
}).catch(console.error);

//Pie chart ranking for beverage
vegaEmbed("#pie", vg_8).then(function(result) {
  console.log("Chart 8 loaded!");
}).catch(console.error);



// for the Choropleth Map (World data)
var choropleth_map = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "title": "Adult Obesity Rate by Country (%)",
  "width": 800,
  "height": 400,
  "projection": {
    "type": "equalEarth"
  },
  "data": {
    "url": "ne_110m_admin_0_countries.json",
    "format": {
      "type": "topojson",
      "feature": "ne_110m_admin_0_countries"
    }
  },
  "transform": [
    {
      "lookup": "properties.NAME",
      "from": {
        "data": {
          "url": "obesity_data_corrected.csv"
        },
        "key": "Country",
        "fields": ["Obesity", "Year"]
      }
    }
  ],
  "mark": {
    "type": "geoshape",
    "stroke": "white",
    "strokeWidth": 0.5
  },
  "encoding": {
    "color": {
  "field": "Obesity",
  "type": "quantitative",
  "scale": {
    "scheme": "oranges",
    "domain": [0, 50],  
    "clamp": true       
  },
  "legend": {
    "title": "Obesity Rate (%)",
    "format": ".0f"
  }
},
    "tooltip": [
      {
        "field": "properties.NAME",
        "type": "nominal",
        "title": "Country"
      },
      {
        "field": "Obesity",
        "type": "quantitative",
        "title": "Obesity Rate (%)",
        "format": ".1f"
      },
      {
        "field": "Year",
        "type": "nominal",
        "title": "Survey Year"
      }
    ]
  }
};

// Display the map
vegaEmbed('#choropleth_map', choropleth_map).then(function(result) {
  console.log("Choropleth map loaded!");
}).catch(console.error);



// Australia obesity choropleth map
var australia_state_obesity_map = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "title": "Overweight or Obese Adults by State/Territory, Australia 2022 (%)",
  "width": 800,
  "height": 600,
  "projection": {
    "type": "mercator",
    "center": [133, -28],
    "scale": 800
  },
  "data": {
    "url": "STE_2016_AUST.json",
    "format": {
      "type": "topojson",
      "feature": "STE_2016_AUST"
    }
  },
  "transform": [
    {
      "lookup": "properties.STE_CODE16",
      "from": {
        "data": {
          "url": "australia_obesity_state.csv"
        },
        "key": "STE_CODE16",
        "fields": ["State_Name", "Obesity_Rate", "PHN_Count"]
      }
    }
  ],
  "mark": {
    "type": "geoshape",
    "stroke": "white",
    "strokeWidth": 1.5
  },
  "encoding": {
    "color": {
      "field": "Obesity_Rate",
      "type": "quantitative",
      "scale": {
        "scheme": "blues",
        "domain": [60, 72]
      },
      "legend": {
        "title": "Obesity Rate (%)",
        "format": ".1f"
      }
    },
    "tooltip": [
      {
        "field": "State_Name",
        "type": "nominal",
        "title": "State/Territory"
      },
      {
        "field": "Obesity_Rate",
        "type": "quantitative",
        "title": "Obesity Rate (%)",
        "format": ".1f"
      },
      {
        "field": "PHN_Count",
        "type": "quantitative",
        "title": "Number of PHN Areas"
      }
    ]
  }
};

// show the aus map
vegaEmbed('#australia_state_obesity_map', australia_state_obesity_map).then(function(result) {
  console.log("Australia state obesity map loaded!");
}).catch(console.error);