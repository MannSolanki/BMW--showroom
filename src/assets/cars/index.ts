import bmw3Main from './bmw_3_series_sedan.png';
import bmw3Back from './bmw_3_series_sedan_back_view.png';
import bmw3Dashboard from './bmw_3_series_sedan_dashboard.png';
import bmw3Front from './bmw_3_series_sedan_front_view.png';
import bmw3Side from './bmw_3_series_sedan_side_view.png';
import bmw5Main from './bmw_5_series_sedan.png';
import bmw5Back from './bmw_5_series_sedan_back_view.png';
import bmw5Dashboard from './bmw_5_series_sedan_dashboard.png';
import bmw5Front from './bmw_5_series_sedan_front_view.png';
import bmw5Side from './bmw_5_series_sedan_side_view.png';
import bmw7Main from './bmw_7_series_sedan.png';
import bmw7Back from './bmw_7_series_sedan_back_view.png';
import bmw7Dashboard from './bmw_7_series_sedan_dashboard.png';
import bmw7Front from './bmw_7_series_sedan_front_view.png';
import bmw7Side from './bmw_7_series_sedan_side_view.png';
import bmwM2Main from './bmw_m2_coupe.png';
import bmwM2Back from './bmw_m2_coupe_back_view.png';
import bmwM2Dashboard from './bmw_m2_coupe_dashboard.png';
import bmwM2Front from './bmw_m2_coupe_front_view.png';
import bmwM2Side from './bmw_m2_coupe_side_view.png';
import bmwM3Main from './bmw_m3_competition_xdrive.png';
import bmwM3Alt from './bmw_m3_competition_xdrive_2.png';
import bmwM3Back from './bmw_m3_competition_xdrive_back_view.png';
import bmwM3Dashboard from './bmw_m3_competition_xdrive_dashboard.png';
import bmwM3Side from './bmw_m3_competition_xdrive_side_view.png';
import bmwM4Main from './bmw_m4_coupe_2.png';
import bmwM4Dashboard from './bmw_m4_coupe_dashboard.png';
import bmwM4Side from './bmw_m4_coupe_side_view.png';
import bmwZ4Main from './bmw_z4.png';
import bmwZ4Back from './bmw_z4_back_view.png';
import bmwZ4Dashboard from './bmw_z4_dashboard.png';
import bmwZ4M40iMain from './bmw_z4_m40i.png';
import bmwZ4M40iBack from './bmw_z4_m40i_back_view.png';
import bmwZ4M40iDashboard from './bmw_z4_m40i_dashboard.png';
import bmwZ4M40iFront from './bmw_z4_m40i_front_view.png';
import bmwZ4M40iSide from './bmw_z4_m40i_side_view.png';

export const carImageSets = {
  'bmw-i4-m50': {
    mainImage: bmwM4Main,
    gallery: [bmwM4Side, bmwM4Dashboard, bmwM3Alt],
  },
  'bmw-m4-cs': {
    mainImage: bmwM4Main,
    gallery: [bmwM4Side, bmwM4Dashboard, bmwM3Back, bmwM3Alt],
  },
  'bmw-7-series': {
    mainImage: bmw7Main,
    gallery: [bmw7Front, bmw7Side, bmw7Back, bmw7Dashboard],
  },
  'bmw-m2': {
    mainImage: bmwM2Main,
    gallery: [bmwM2Front, bmwM2Side, bmwM2Back, bmwM2Dashboard],
  },
  'bmw-m5-2025': {
    mainImage: bmwM3Main,
    gallery: [bmwM3Alt, bmwM3Side, bmwM3Back, bmwM3Dashboard],
  },
  'bmw-3-series': {
    mainImage: bmw3Main,
    gallery: [bmw3Front, bmw3Side, bmw3Back, bmw3Dashboard],
  },
  'bmw-5-series-touring': {
    mainImage: bmw5Main,
    gallery: [bmw5Front, bmw5Side, bmw5Back, bmw5Dashboard],
  },
  'bmw-8-series-gran-coupe': {
    mainImage: bmw7Front,
    gallery: [bmw7Main, bmw7Side, bmw7Back, bmw7Dashboard],
  },
  'bmw-ix-m70': {
    mainImage: bmw5Front,
    gallery: [bmw5Main, bmw5Side, bmw5Back, bmw5Dashboard],
  },
  'bmw-z4-m40i': {
    mainImage: bmwZ4M40iMain,
    gallery: [bmwZ4M40iFront, bmwZ4M40iSide, bmwZ4M40iBack, bmwZ4M40iDashboard],
  },
  'bmw-i5': {
    mainImage: bmw5Main,
    gallery: [bmw5Front, bmw5Side, bmw5Back, bmw5Dashboard],
  },
  'bmw-i7-m70-xdrive': {
    mainImage: bmw7Main,
    gallery: [bmw7Front, bmw7Side, bmw7Back, bmw7Dashboard],
  },
  'bmw-z4-roadster': {
    mainImage: bmwZ4Main,
    gallery: [bmwZ4Back, bmwZ4Dashboard],
  },
} as const;
