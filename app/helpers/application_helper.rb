module ApplicationHelper
  def icon(name, variant: :outline, folder: nil, path: nil, class_name: nil, title: nil, **options)
    title ||= name.to_s.underscore.humanize
    path ||= if folder
               "icons/#{folder}/#{name}.svg"
    else
               "icons/#{variant}/#{name}.svg"
    end

    options[:title] = title
    options[:aria] = true
    options[:nocomment] = true
    options[:class] = class_name if class_name

    inline_svg_tag(path, **options)
  end
end
