<?php
/**
 * Plugin Name: Dairy Cool Farm Promo Banners
 * Description: Manage the promotional banners shown on the Dairy Cool Farm homepage (headless Next.js site).
 * Version:     1.0.0
 * Author:      Dairy Cool Farm
 *
 * HOW IT WORKS
 * - Adds a "Promo Banners" menu in wp-admin.
 * - Each banner = Title (used as image alt text) + Featured Image (desktop banner)
 *   + optional Mobile Image + optional Link + Order.
 * - Only "Published" banners are shown. Set to "Draft" to hide a banner.
 * - Lower "Order" number shows first (Page Attributes box on the right).
 * - Exposed at: /wp-json/wp/v2/promo_banner  (field "banner" holds everything the site needs)
 */

if (!defined('ABSPATH')) {
    exit;
}

/* -------------------------------------------------------------------------- */
/* Post type                                                                  */
/* -------------------------------------------------------------------------- */
add_action('init', function () {
    register_post_type('promo_banner', [
        'labels' => [
            'name'               => 'Promo Banners',
            'singular_name'      => 'Promo Banner',
            'add_new'            => 'Add New Banner',
            'add_new_item'       => 'Add New Promo Banner',
            'edit_item'          => 'Edit Promo Banner',
            'new_item'           => 'New Promo Banner',
            'all_items'          => 'All Promo Banners',
            'menu_name'          => 'Promo Banners',
            'featured_image'     => 'Banner Image (Desktop)',
            'set_featured_image' => 'Set desktop banner image',
            'remove_featured_image' => 'Remove desktop banner image',
            'use_featured_image' => 'Use as desktop banner image',
        ],
        'public'              => true,
        'publicly_queryable'  => false,
        'exclude_from_search' => true,
        'show_in_nav_menus'   => false,
        'has_archive'         => false,
        'rewrite'             => false,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'menu_position'       => 5,
        'menu_icon'           => 'dashicons-format-image',
        'supports'            => ['title', 'thumbnail', 'page-attributes'],
        'show_in_rest'        => true,
    ]);
});

// Make sure featured images are enabled for this post type.
add_action('after_setup_theme', function () {
    add_theme_support('post-thumbnails', ['promo_banner']);
}, 100);

/* -------------------------------------------------------------------------- */
/* Banner settings meta box                                                   */
/* -------------------------------------------------------------------------- */
add_action('add_meta_boxes', function () {
    add_meta_box(
        'dc_promo_banner_settings',
        'Banner Settings',
        'dc_promo_banner_render_meta_box',
        'promo_banner',
        'normal',
        'high'
    );
});

function dc_promo_banner_render_meta_box($post)
{
    wp_nonce_field('dc_promo_banner_save', 'dc_promo_banner_nonce');

    $link       = get_post_meta($post->ID, '_dc_promo_link_url', true);
    $new_tab    = get_post_meta($post->ID, '_dc_promo_new_tab', true) === '1';
    $mobile_id  = (int) get_post_meta($post->ID, '_dc_promo_mobile_image_id', true);
    $mobile_url = $mobile_id ? wp_get_attachment_image_url($mobile_id, 'medium') : '';
    ?>
    <p>
        <label for="dc_promo_link_url"><strong>Link (where the banner goes when clicked)</strong></label><br>
        <input type="text" id="dc_promo_link_url" name="dc_promo_link_url" value="<?php echo esc_attr($link); ?>"
               class="widefat" placeholder="/shop  or  #shop  or  https://...">
        <span class="description">Leave empty for a non-clickable banner. Use <code>/shop</code> for the shop page, <code>#shop</code> to scroll to products on the homepage.</span>
    </p>
    <p>
        <label>
            <input type="checkbox" name="dc_promo_new_tab" value="1" <?php checked($new_tab); ?>>
            Open link in a new tab
        </label>
    </p>
    <hr>
    <p><strong>Mobile Image (optional)</strong><br>
        <span class="description">A square version for phones (recommended 1080&times;1080). If empty, the desktop banner image (Featured Image) is used on all screens.</span>
    </p>
    <div id="dc_promo_mobile_preview" style="margin-bottom:8px;">
        <?php if ($mobile_url) : ?>
            <img src="<?php echo esc_url($mobile_url); ?>" style="max-width:200px;height:auto;border:1px solid #ddd;">
        <?php endif; ?>
    </div>
    <input type="hidden" id="dc_promo_mobile_image_id" name="dc_promo_mobile_image_id" value="<?php echo esc_attr($mobile_id ?: ''); ?>">
    <button type="button" class="button" id="dc_promo_mobile_select">Select Mobile Image</button>
    <button type="button" class="button" id="dc_promo_mobile_remove" <?php if (!$mobile_id) echo 'style="display:none"'; ?>>Remove</button>

    <hr>
    <p class="description">
        <strong>Tips:</strong> Set the <em>desktop banner</em> using <strong>Featured Image</strong> on the right (recommended size 1920&times;800).
        Change the display order with <strong>Page Attributes &rarr; Order</strong> (lower shows first).
        Switch a banner to <strong>Draft</strong> to hide it without deleting.
    </p>

    <script>
    jQuery(function ($) {
        var frame;
        $('#dc_promo_mobile_select').on('click', function (e) {
            e.preventDefault();
            if (frame) { frame.open(); return; }
            frame = wp.media({ title: 'Select Mobile Banner Image', button: { text: 'Use this image' }, library: { type: 'image' }, multiple: false });
            frame.on('select', function () {
                var att = frame.state().get('selection').first().toJSON();
                var url = (att.sizes && att.sizes.medium) ? att.sizes.medium.url : att.url;
                $('#dc_promo_mobile_image_id').val(att.id);
                $('#dc_promo_mobile_preview').html('<img src="' + url + '" style="max-width:200px;height:auto;border:1px solid #ddd;">');
                $('#dc_promo_mobile_remove').show();
            });
            frame.open();
        });
        $('#dc_promo_mobile_remove').on('click', function (e) {
            e.preventDefault();
            $('#dc_promo_mobile_image_id').val('');
            $('#dc_promo_mobile_preview').empty();
            $(this).hide();
        });
    });
    </script>
    <?php
}

add_action('admin_enqueue_scripts', function ($hook) {
    $screen = get_current_screen();
    if ($screen && $screen->post_type === 'promo_banner') {
        wp_enqueue_media();
    }
});

add_action('save_post_promo_banner', function ($post_id) {
    if (!isset($_POST['dc_promo_banner_nonce']) || !wp_verify_nonce($_POST['dc_promo_banner_nonce'], 'dc_promo_banner_save')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }

    $link = isset($_POST['dc_promo_link_url']) ? trim(wp_unslash($_POST['dc_promo_link_url'])) : '';
    // Allow relative paths (/shop), anchors (#shop) and full URLs.
    if ($link !== '' && $link[0] !== '/' && $link[0] !== '#') {
        $link = esc_url_raw($link);
    } else {
        $link = sanitize_text_field($link);
    }
    update_post_meta($post_id, '_dc_promo_link_url', $link);

    update_post_meta($post_id, '_dc_promo_new_tab', !empty($_POST['dc_promo_new_tab']) ? '1' : '0');

    $mobile_id = isset($_POST['dc_promo_mobile_image_id']) ? absint($_POST['dc_promo_mobile_image_id']) : 0;
    if ($mobile_id) {
        update_post_meta($post_id, '_dc_promo_mobile_image_id', $mobile_id);
    } else {
        delete_post_meta($post_id, '_dc_promo_mobile_image_id');
    }
});

/* -------------------------------------------------------------------------- */
/* Admin list: show thumbnail + order columns                                 */
/* -------------------------------------------------------------------------- */
add_filter('manage_promo_banner_posts_columns', function ($cols) {
    $new = [];
    foreach ($cols as $key => $label) {
        if ($key === 'title') {
            $new['dc_thumb'] = 'Banner';
        }
        $new[$key] = $label;
    }
    $new['dc_order'] = 'Order';
    return $new;
});

add_action('manage_promo_banner_posts_custom_column', function ($col, $post_id) {
    if ($col === 'dc_thumb') {
        echo get_the_post_thumbnail($post_id, [160, 60], ['style' => 'width:160px;height:auto;']);
    }
    if ($col === 'dc_order') {
        echo (int) get_post_field('menu_order', $post_id);
    }
}, 10, 2);

/* -------------------------------------------------------------------------- */
/* REST API: single "banner" field with everything the frontend needs         */
/* -------------------------------------------------------------------------- */
function dc_promo_image_data($attachment_id)
{
    if (!$attachment_id) {
        return null;
    }
    $src = wp_get_attachment_image_src($attachment_id, 'full');
    if (!$src) {
        return null;
    }
    return [
        'url'    => $src[0],
        'width'  => (int) $src[1],
        'height' => (int) $src[2],
    ];
}

add_action('rest_api_init', function () {
    register_rest_field('promo_banner', 'banner', [
        'get_callback' => function ($post) {
            $id = $post['id'];
            return [
                'title'       => html_entity_decode(get_the_title($id), ENT_QUOTES, 'UTF-8'),
                'image'       => dc_promo_image_data(get_post_thumbnail_id($id)),
                'mobileImage' => dc_promo_image_data((int) get_post_meta($id, '_dc_promo_mobile_image_id', true)),
                'linkUrl'     => (string) get_post_meta($id, '_dc_promo_link_url', true),
                'openInNewTab'=> get_post_meta($id, '_dc_promo_new_tab', true) === '1',
                'order'       => (int) get_post_field('menu_order', $id),
            ];
        },
        'schema' => null,
    ]);
});
